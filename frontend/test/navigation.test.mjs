import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import axios, { AxiosError } from "axios";
import axiosClient from "../src/config/axiosClient.js";
import { setNavigation } from "../src/config/navigationRef.js";
import { getReturnPath } from "../src/routes/paths.js";
import { getToken, getUser, setSession } from "../src/services/TokenService.js";

const values = new Map();
globalThis.localStorage = {
  getItem: (key) => values.get(key) ?? null,
  setItem: (key, value) => values.set(key, String(value)),
  removeItem: (key) => values.delete(key),
};
globalThis.window = Object.assign(new EventTarget(), {
  location: { pathname: "/perfil", search: "?tab=datos", hash: "#nombre" },
});
let navigations;
beforeEach(() => {
  values.clear();
  navigations = [];
  setNavigation((...args) => navigations.push(args));
});
const session = (token) => ({
  accessToken: token,
  usuario: {
    id: 1,
    nombre: "Test",
    email: "test@example.test",
    rol: "estudiante",
  },
});
const reject401 = (config) =>
  Promise.reject(
    new AxiosError("Unauthorized", "ERR_BAD_REQUEST", config, null, {
      status: 401,
      data: { error: { message: "Token vencido." } },
      headers: {},
      config,
    }),
  );

test("login preserves local query and hash, and respects the destination role", () => {
  assert.equal(
    getReturnPath("/cursos?q=react&page=2#temario", "estudiante"),
    "/cursos?q=react&page=2#temario",
  );
  assert.equal(
    getReturnPath("/instructor/cursos/1/editar", "estudiante"),
    "/mis-cursos",
  );
  assert.equal(
    getReturnPath("/lecciones/1", "instructor"),
    "/instructor/cursos",
  );
  for (const path of [
    "https://example.test",
    "//example.test",
    "/\\example.test",
    "/login",
    "/register",
    undefined,
  ])
    assert.equal(getReturnPath(path, "estudiante"), "/mis-cursos");
});
test("current-session 401 clears the session and navigates back to login with a return path", async () => {
  setSession(session("expired"));
  await assert.rejects(axiosClient.get("/users/me", { adapter: reject401 }), {
    message: "Token vencido.",
    status: 401,
  });
  assert.equal(getToken(), null);
  assert.equal(getUser(), null);
  assert.deepEqual(navigations, [
    ["/login", { replace: true, state: { from: "/perfil?tab=datos#nombre" } }],
  ]);
});
test("a late 401 from a previous session does not discard a new login", async () => {
  setSession(session("old"));
  await assert.rejects(
    axiosClient.get("/users/me", {
      adapter: (config) => {
        setSession(session("new"));
        return reject401(config);
      },
    }),
  );
  assert.equal(getToken(), "new");
  assert.equal(navigations.length, 0);
});
test("incorrect login credentials show their error without redirecting the form", async () => {
  await assert.rejects(
    axiosClient.post("/auth/login", {}, { adapter: reject401 }),
  );
  assert.equal(navigations.length, 0);
});
test("cancellation preserves the session and remains distinguishable from an API error", async () => {
  setSession(session("valid"));
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(
    axiosClient.get("/users/me", { signal: controller.signal }),
    (error) => axios.isCancel(error),
  );
  assert.equal(getToken(), "valid");
  assert.equal(navigations.length, 0);
});

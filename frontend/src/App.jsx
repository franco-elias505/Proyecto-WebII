import RouterConfig from "./routes/RouterConfig";
import TasteMotion from "./components/TasteMotion";
import NavigationHandler from "./routes/NavigationHandler";

export default function App() {
  return (
    <>
      <NavigationHandler />
      <TasteMotion />
      <RouterConfig />
    </>
  );
}

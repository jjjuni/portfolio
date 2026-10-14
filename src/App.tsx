import BootScreen from "./component/bootScreen/BootScreen";
import Background from "./component/mac/Background";
import Content from "./component/mac/Content";
import Dock from "./component/mac/Dock";
import ProjectWindow from "./component/projects/window/ProjectWindow";
import Window from "./component/window/Window";

function App() {
  return (
    <>
      <div id="page" className="w-screen h-[100dvh] select-none">
        <BootScreen>
          <div className={`absolute`}>
            <Background />
          </div>
          <Content />
          <Window name="About" />
          <Window name="Skills" />
          <Window name="Projects" />
          <ProjectWindow />
          {/* outside the desktop layer so it (and its reveal strip) can sit above full screen windows */}
          <Dock />
        </BootScreen>
      </div>
    </>
  );
}

export default App;

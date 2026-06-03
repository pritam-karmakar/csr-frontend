import React from "react";
import Routers from "./Route";
import CustomizerProvider from "./Helper/Customizer/CustomizerProvider";
import AnimationThemeProvider from "./Helper/AnimationTheme/AnimationThemeProvider";
const App = () => {
  return (
    <div className="App">
      <CustomizerProvider>
        <AnimationThemeProvider>
          <Routers />
        </AnimationThemeProvider>
      </CustomizerProvider>
    </div>
  );
};

export default App;
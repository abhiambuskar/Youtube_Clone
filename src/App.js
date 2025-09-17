import Body from "./Components/Body";
import Header from "./Components/Header";
import { Provider } from "react-redux";
import store from "./utils/store";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Maincontainer from "./Components/Maincontainer";
import WatchPage from "./Components/WatchPage";
import Footer from "./Components/Footer";
import VideoList from "./Components/VideoList";
import VideoWatch from "./Components/VideoWatch";

function App() {

  const approuter = createBrowserRouter([{
    path:"/",
    element: <Body/>,
    children:[
      {
        path: "/",
        element:<Maincontainer/>
      },{
        path: "/watch",
        element:<WatchPage/>
      },{
        path:"/list",
        element: <VideoList/>
      },{
        path:"/video",
        element: <VideoWatch/>
      }
    ]
  }])

  return (

    <Provider store={store}>
      <div className="App">
        <Header/>
        <RouterProvider router={approuter}/>
        <Footer/>
      </div>
    </Provider>

  );
}

export default App;

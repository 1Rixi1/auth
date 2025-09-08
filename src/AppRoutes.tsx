import {createBrowserRouter, RouterProvider} from "react-router-dom";
import {EmailSignIn} from "./features/signin/EmailSignIn.tsx";
import {SsoSignIn} from "./features/signin/SsoSignIn.tsx";
import {OAuthImplementHasHandler} from "./routes/OAuthImplementHasHandler.tsx";
import {OAuthCodeHandler} from "./routes/OAuthCodeHandler.tsx";
import {GetTodos} from "./features/demo/getTodos.tsx";


const router = createBrowserRouter([
    {path: '/', element: <div>Главная Страницы (заглушка)</div>},
    {path: '/signin', element: <div><EmailSignIn/></div>},
    {path: '/signin/sso', element: <div><SsoSignIn/></div>},
    {path: '/oauth/yandex/callback', element: <OAuthImplementHasHandler/>},
    {path: '/oauth/callback', element: <OAuthCodeHandler/>},
    {path: '/demo/todos', element: <GetTodos/>},
    {path: '*', element: <div style={{padding: 24}}>404</div>}
])

export const AppRoutes = () => {
    return <RouterProvider router={router}/>
}



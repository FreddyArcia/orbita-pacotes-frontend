import { useEffect } from "react";
import "./App.css";
import { AppRouter } from "./router/AppRouter";
import { whoami } from "./utils";
import { userStore } from "./store/user";
import { useAtom } from "jotai";

function App() {

    const [, setUser] = useAtom(userStore);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const res = await whoami();
                setUser(res);
            } catch (error) {
                console.error("Failed to fetch user data", error);
            }
        };

        fetchUserData();
    }, []);


  return (<AppRouter />);
}

export default App;

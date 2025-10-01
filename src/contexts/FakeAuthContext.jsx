import { createContext, useContext, useReducer } from "react";


const intialState = {
    user: null,
    isAuthenticated: false,
}

function reducer(state, action) {
    switch (action.type) {
        case 'login':
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true,
            };
        case 'logOut':
            return {
                ...state,
                user: null,
                isAuthenticated: false,
            };
        default:
            throw new Error("Unknown action")
    }
}

const FAKE_USER = {
    name: "Jack",
    email: "jack@example.com",
    password: "qwerty",
    avatar: "https://i.pravatar.cc/100?u=zz",
};

const AuthContext = createContext();
function AuthProvider({ children }) {

    const [{ user, isAuthenticated }, dispatch] = useReducer(reducer, intialState);

    function login(email, password) {
        if (email === FAKE_USER.email && password === FAKE_USER.password)
            dispatch({ type: "login", payload: FAKE_USER })
    }
    function logOut() {
        dispatch({ type: "logOut" })
    }
    return <AuthContext.Provider
        value={
            {
                user,
                isAuthenticated,
                logOut,
                login
            }
        }>
        {children}
    </AuthContext.Provider>
}
function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) throw new Error("AuthConext was used outside AuthProvider");
    return context;
}
export { AuthProvider, useAuth }
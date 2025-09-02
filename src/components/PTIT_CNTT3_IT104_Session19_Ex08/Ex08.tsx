import React from 'react'
type State = {
    loading: boolean;
    success: boolean;
    error: string;
};
type Action =
    | { type: "LOGIN_START" }
    | { type: "LOGIN_SUCCESS" }
    | { type: "LOGIN_ERROR"; payload: string };

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case "LOGIN_START":
            return { loading: true, success: false, error: "" };
        case "LOGIN_SUCCESS":
            return { loading: false, success: true, error: "" };
        case "LOGIN_ERROR":
            return { loading: false, success: false, error: action.payload };
        default:
            return state;
    }
};
function Ex08() {
    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");

    const [state, dispatch] = React.useReducer(reducer, {
        loading: false,
        success: false,
        error: "",
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: "LOGIN_START" });
        setTimeout(() => {
            if (username === "admin" && password === "123") {
                dispatch({ type: "LOGIN_SUCCESS" });
            } else {
                dispatch({ type: "LOGIN_ERROR", payload: "Đăng nhập thất bại" });
            }
        }, 1500);
    };

    return (
        <div>
            <h2>Đăng nhập</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "1rem" }}>
                    <label>Username:</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>

                <div style={{ marginBottom: "1rem" }}>
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button
                    type="submit"
                    disabled={state.loading}
                >
                    {state.loading ? "Đang đăng nhập..." : "Đăng nhập"}
                </button>
            </form>
            {state.error && <p>{state.error}</p>}
            {state.success && <p>Đăng nhập thành công!</p>}
        </div>
    );
}

export default Ex08

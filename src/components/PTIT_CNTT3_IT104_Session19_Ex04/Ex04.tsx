import React from 'react'

const emailRegex = /^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function Ex04() {
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [errors, setErrors] = React.useState({ name: "", email: "" });

    const validateName = (value: string) => {
        if (!value.trim()) return "Trường này là bắt buộc";
        return "";
    };

    const validateEmail = (value: string) => {
        if (!value.trim()) return "Trường này là bắt buộc";
        if (!emailRegex.test(value)) return "Email không hợp lệ";
        return "";
    };

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setName(value);
        setErrors((prev) => ({ ...prev, name: validateName(value) }));
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setEmail(value);
        setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const nameError = validateName(name);
        const emailError = validateEmail(email);

        setErrors({ name: nameError, email: emailError });

        if (!nameError && !emailError) {
            alert("Gửi thành công!");
        }
    };

    const isDisabled = errors.name !== "" || errors.email !== "" || !name || !email;

    return (
        <div style={{ fontFamily: "Arial", padding: "20px" }}>
            <h2>Form Đăng Ký</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Họ tên:</label><br />
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={handleNameChange}
                        placeholder="Nhập họ tên..."
                    />
                    {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
                </div>

                <div style={{ marginTop: "10px" }}>
                    <label htmlFor="email">Email:</label><br />
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={handleEmailChange}
                        placeholder="example@gmail.com"
                    />
                    {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
                </div>

                <button
                    type="submit"
                    disabled={isDisabled}
                    style={{ marginTop: "15px", padding: "8px 16px" }}
                >
                    Gửi
                </button>
            </form>
        </div>
    );
}

export default Ex04

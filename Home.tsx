const HomePage = () => {
    const isLoggedIn = true;
    const users = ["Vinnicent", "Claire", "Faith", "Philip", "Rein"];
    return (
        <>
            {isLoggedIn ? (
                <div>Welcome to our home page</div>
            ) : (
                <div>Login in to view content</div>
            )}

            {users.map((user, index) => (
                <div key={index}>{user}</div>
            ))}
        </>
    );
};

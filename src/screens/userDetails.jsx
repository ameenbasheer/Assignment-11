import { useParams, useNavigate } from "react-router-dom";

function UserDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const users = [
        { id: 1, name: 'John Doe', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
        { id: 3, name: 'Ameen', email: 'ameen@example.com' },
        { id: 4, name: 'Rahul', email: 'rahul@example.com' },
        { id: 5, name: 'Peter', email: 'peter@example.com' }
    ];
    const user = users.find(u => u.id === parseInt(id));

    if (!user) {
        return <h2>User Not Found</h2>;
    }

    return (
        <div>
            <h1>{user.name}</h1>
            <p>Email: {user.email}</p>

            <button onClick={() => navigate("/users")}>
                Go Back
            </button>
        </div>
    );
}

export default UserDetail;
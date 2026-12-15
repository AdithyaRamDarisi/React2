import { useEffect, useState } from "react";

import { getUsers } from "../api/api";

import Loading from "./Loading";

import ErrorMessage from "./ErrorMessage";

function UserList() {

  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [limit, setLimit] = useState(10);

  const [total, setTotal] = useState(0);

  const fetchUsers = async () => {

    try {

      setLoading(true);

      setError("");

      const data = await getUsers(search, limit);

      setUsers(data.users);

      setTotal(data.total);

    } catch (error) {

      setError(error.message);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    const timer = setTimeout(() => {
      fetchUsers();
    }, 400);

    return () => clearTimeout(timer);

  }, [search, limit]);

  return (

    <div className="section">

      <div className="section-header">

        <div>
          <h2>Users Directory</h2>

          <p>Explore users fetched using Fetch API</p>
        </div>

        <span className="count">
          {total} Users
        </span>

      </div>

      <div className="controls">

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={limit}
          onChange={(event) => setLimit(Number(event.target.value))}
        >
          <option value={5}>5 Users</option>
          <option value={10}>10 Users</option>
          <option value={20}>20 Users</option>
        </select>

      </div>

      {loading ? (

        <Loading />

      ) : error ? (

        <ErrorMessage
          message={error}
          onRetry={fetchUsers}
        />

      ) : (

        <div className="user-grid">

          {users.length > 0 ? (

            users.map((user) => (

              <div className="user-card" key={user.id}>

                <img
                  src={user.image}
                  alt={user.firstName}
                />

                <div>

                  <h3>
                    {user.firstName} {user.lastName}
                  </h3>

                  <p>{user.email}</p>

                  <span>{user.company.title}</span>

                </div>

              </div>

            ))

          ) : (

            <p className="empty-message">
              No users found.
            </p>

          )}

        </div>

      )}

    </div>

  );

}

export default UserList;
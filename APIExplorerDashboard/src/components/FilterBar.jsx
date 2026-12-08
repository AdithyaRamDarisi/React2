function FilterBar({
  search,
  setSearch,
  userId,
  setUserId,
  client,
  setClient,
}) {
  return (
    <div className="filter-bar">

      <input
        type="text"
        placeholder="Search posts by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      >
        <option value="">All Users</option>

        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((id) => (
          <option key={id} value={id}>
            User {id}
          </option>
        ))}
      </select>

      <select
        value={client}
        onChange={(e) => setClient(e.target.value)}
      >
        <option value="axios">Axios</option>
        <option value="fetch">Fetch API</option>
      </select>

    </div>
  );
}

export default FilterBar;
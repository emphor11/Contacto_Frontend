const formatDateTime = (dateString) => {
  const date = new Date(dateString);

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ContactList = ({ contacts, onDelete }) => (
  <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg px-6 py-6">
    <h2 className="text-xl text-center font-[Avenir] font-semibold text-gray-800 mb-4">
      Saved Contacts
    </h2>

    {contacts.length === 0 ? (
      <p className="text-sm font-[Avenir] text-gray-500 text-center py-6">
        No contacts added yet.
      </p>
    ) : (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left  text-md  border-b">
              <th className="py-3 font-[Avenir] ">Name</th>
              <th className="py-3 font-[Avenir]">Email</th>
              <th className="py-3 font-[Avenir]">Phone</th>
              <th className="py-3 font-[Avenir]">Messages</th>
              <th className="py-3 font-[Avenir]">Date</th>
              <th className="py-3 font-[Avenir] text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {contacts.map((c) => (
              <tr
                key={c._id || c.email}
                className="border-b last:border-b-0 hover:bg-gray-50 transition"
              >
                <td className="py-3 text-sm font-[Avenir] text-gray-800">
                  {c.name}
                </td>

                {c.email ?(<td className="py-3 font-[Avenir] text-sm text-gray-600">
                  {c.email}
                </td>): 
                <p className="py-3 text-sm font-[Avenir] text-gray-600">
                ---
              </p>}

                <td className="py-3 text-sm font-[Avenir] text-gray-600">
                  {c.phone}
                </td>
                {c.message ?(<td className="py-3 font-[Avenir] text-sm text-gray-600">
                  {c.message}
                </td>): 
                <p className="py-3 text-sm font-[Avenir] text-gray-600">
                No Message from this contact.
              </p>}
              <td className="py-3 text-sm font-[Avenir] text-gray-800">
                  {formatDateTime(c.createdAt)}
                </td>

                <td className="py-3 text-right">
                  <button
                    onClick={() => onDelete(c.email)}
                    className="text-md font-[Avenir] rounded-b-lg bg-red-500 text-white px-2 py-1  transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
);

export default ContactList;

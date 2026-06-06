import { useEffect, useRef, useState } from "react";

export default function Table({ gettabledata }) {
  const tableRef = useRef(null);
  const [fixedHeader, setFixedHeader] = useState(false);
  const [tableWidth, setTableWidth] = useState(0);

  useEffect(() => {

    const handleScroll = () => {
      setFixedHeader(window.scrollY > 200);

      if (tableRef.current) {
        setTableWidth(tableRef.current.offsetWidth);
      }

    };

    window.addEventListener("scroll", handleScroll);

    // set initial width
    if (tableRef.current) {
      setTableWidth(tableRef.current.offsetWidth);
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="p-4">
      <div className="overflow-x-auto border rounded-lg shadow">

        <table ref={tableRef} className="min-w-full text-sm">

          <thead
            style={{ width: tableWidth }}
            className={`${
              fixedHeader
                ? "fixed shadow-lg bg-indigo-600 text-white"
                : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
            }`}
          >
            <tr>
              <th className="px-6 py-4 text-left">Name</th>
              <th className="px-6 py-4 text-left">Age</th>
              <th className="px-6 py-4 text-left">Email</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {gettabledata.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4">{item.name}</td>
                <td className="px-6 py-4">{item.age}</td>
                <td className="px-6 py-4">{item.email}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}
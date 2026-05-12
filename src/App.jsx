import { useState, useEffect } from 'react';
import Button from './component/Button';
import NavBar from './component/NavBar';
import Mystory from './page/Mystory';
import { getEmployees } from './services/getEmployees';
import { postEmployees } from './services/postEmployees';

export default function App() {
  const [page, setPage] = useState('home');
  const [sector, setSector] = useState('');
  const [employees, setEmployees] = useState([]);

  const loadData = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <NavBar setPage={setPage} currentPage={page} />

      <main className="container mx-auto">
        {page === 'home' ? (
          <section className="text-center py-20 animate-fade-in">
            <div className="mb-10">
              <h1 className="text-5xl font-bold mb-4">Generation Thailand</h1>
              <h2 className="text-2xl text-gray-400">
                Home - {sector === 'admin' ? 'Admin Sector' : 'User Sector'}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto mb-10">
              <Button text="User Dashboard" onClick={() => setSector(sector === 'user' ? '' : 'user')} />
              <Button text="Admin Dashboard" onClick={() => setSector(sector === 'admin' ? '' : 'admin')} />
            </div>

            {/* Admin Input Form */}
            {sector === 'admin' && (
              <div className="mb-8 p-6 bg-gray-800 rounded-lg flex gap-4 justify-center items-center">
                <input className="p-2 rounded bg-gray-700 border border-gray-600" placeholder="Name" />
                <input className="p-2 rounded bg-gray-700 border border-gray-600" placeholder="Lastname" />
                <input className="p-2 rounded bg-gray-700 border border-gray-600" placeholder="Position" />
                <button className="bg-[#b4ff39] text-black px-6 py-2 rounded font-bold">Save</button>
              </div>
            )}

            {/* Table Area */}
            {sector !== '' && (
              <div className="overflow-x-auto bg-gray-900 rounded-lg shadow-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-800 text-[#b4ff39]">
                      <th className="p-4 border-b border-gray-700">Name</th>
                      <th className="p-4 border-b border-gray-700">Lastname</th>
                      <th className="p-4 border-b border-gray-700">Position</th>
                    </tr>
                  </thead>
                  <tbody>

                    {employees.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-800 transition-colors">
                        <td className="p-4 border-b border-gray-800">{item.first_name}</td>
                        <td className="p-4 border-b border-gray-800">{item.last_name}</td>
                        <td className="p-4 border-b border-gray-800">{item.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ) : (
          <Mystory />
        )}
      </main>
    </div>
  );
}
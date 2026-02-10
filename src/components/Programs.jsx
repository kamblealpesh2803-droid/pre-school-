import { useEffect, useState } from 'react';
import { BookOpen, Laptop, Wrench, Palette, Music, Globe } from 'lucide-react';
import { supabase } from '../lib/supabase';

const iconMap = {
  BookOpen,
  Laptop,
  Wrench,
  Palette,
  Music,
  Globe,
};

export default function Programs() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrograms();
  }, []);

  async function fetchPrograms() {
    const { data, error } = await supabase
      .from('programs')
      .select('*')
      .order('created_at', { ascending: true });

    if (!error && data) {
      setPrograms(data);
    }
    setLoading(false);
  }

  return (
    <section id="programs" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Programs</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive programs designed to ignite passion and unlock potential in every student
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => {
              const Icon = iconMap[program.icon] || BookOpen;
              return (
                <div
                  key={program.id}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition group cursor-pointer"
                >
                  <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition">
                    <Icon className="h-8 w-8 text-blue-600 group-hover:text-white transition" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{program.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t">
                    <span className="text-sm font-semibold text-blue-600">{program.duration}</span>
                    <button className="text-blue-600 font-semibold hover:text-blue-700 transition">
                      Learn More →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

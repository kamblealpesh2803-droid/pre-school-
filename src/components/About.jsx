import { Target, Eye, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Excellence Academy</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A legacy of academic excellence, innovation, and holistic development since 2009
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-2xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/8500368/pexels-photo-8500368.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="School campus"
                className="w-full h-full object-cover opacity-90"
              />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">Building Tomorrow's Leaders Today</h3>
            <p className="text-gray-600 leading-relaxed">
              Excellence Academy stands at the forefront of educational innovation, combining traditional values with modern teaching methodologies. Our state-of-the-art facilities and dedicated faculty create an environment where students thrive academically, socially, and personally.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We believe in nurturing not just academic excellence, but also character, creativity, and critical thinking. Our holistic approach ensures that every student discovers their unique potential and develops the skills needed for success in an ever-changing world.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="text-center">
                <p className="text-4xl font-bold text-blue-600">2,500+</p>
                <p className="text-sm text-gray-600">Students</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-blue-600">150+</p>
                <p className="text-sm text-gray-600">Faculty</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-blue-600">95%</p>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100">
            <div className="bg-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
              <Target className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To provide world-class education that empowers students to become confident, compassionate, and innovative leaders who make a positive impact on society.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border border-green-100">
            <div className="bg-green-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
              <Eye className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be recognized globally as a leading institution that transforms lives through excellence in education, innovation, and character development.
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl border border-orange-100">
            <div className="bg-orange-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
              <Heart className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Values</h3>
            <p className="text-gray-600 leading-relaxed">
              Integrity, excellence, innovation, compassion, and inclusivity form the foundation of everything we do and every decision we make.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

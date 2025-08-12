
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const About = () => {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            About Saawi Vision
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Our mission and values
          </p>
        </div>

        <div className="space-y-12">
          <Card>
            <CardHeader>
              <h2 className="text-2xl font-bold text-gray-900">Our Story</h2>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Saawi Vision was founded in 2023 with a simple mission: to create intuitive and beautiful web applications 
                that help businesses grow and succeed. Our team of passionate designers and developers work tirelessly to 
                craft experiences that delight users and solve real-world problems.
              </p>
              <p className="mt-4 text-gray-600">
                What started as a small project has grown into a comprehensive platform used by companies across the globe.
                We're proud of our journey so far, but we're even more excited about what the future holds.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-2xl font-bold text-gray-900">Our Team</h2>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-3 mt-8">
                {[1, 2, 3].map((person) => (
                  <div key={person} className="text-center">
                    <div className="mx-auto h-40 w-40 rounded-full bg-gray-200"></div>
                    <div className="mt-4">
                      <h3 className="text-lg font-medium text-gray-900">Team Member {person}</h3>
                      <p className="text-sm text-gray-500">Position {person}</p>
                    </div>
                    <p className="mt-2 text-gray-500">
                      Brief description about this team member and their role at the company.
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-2xl font-bold text-gray-900">Our Values</h2>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Innovation</h3>
                  <p className="mt-2 text-gray-500">
                    We constantly push boundaries and explore new technologies to deliver cutting-edge solutions.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Quality</h3>
                  <p className="mt-2 text-gray-500">
                    We never compromise on quality, paying attention to every detail in our work.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">User-Centered</h3>
                  <p className="mt-2 text-gray-500">
                    We always put users first, designing experiences that are intuitive and enjoyable.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Integrity</h3>
                  <p className="mt-2 text-gray-500">
                    We operate with honesty and transparency in everything we do.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;

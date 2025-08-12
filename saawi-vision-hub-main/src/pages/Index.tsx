
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const Index = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const features = [
    {
      title: "Modern Design",
      description: "Beautifully crafted interfaces with attention to detail and user experience."
    },
    {
      title: "Responsive Layout",
      description: "Looks great on any device, from mobile phones to widescreen displays."
    },
    {
      title: "Fast Performance",
      description: "Optimized for speed and efficiency to provide the best user experience."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="py-16 bg-gradient-to-r from-blue-500 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
            Welcome to Saawi Vision
          </h1>
          <p className="mt-3 max-w-md mx-auto text-lg text-blue-100 sm:text-xl md:mt-5">
            Building the future of modern web applications
          </p>
          <div className="mt-8 flex justify-center">
            <Button 
              onClick={() => setIsDialogOpen(true)}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-700 hover:bg-blue-800"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Key Features
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              Discover what makes Saawi Vision special
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <h3 className="text-lg font-medium text-gray-900">{feature.title}</h3>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-500">{feature.description}</p>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button variant="link" className="text-blue-600">
                    Learn more
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Ready to get started?
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Join thousands of satisfied customers today.
            </p>
            <div className="mt-8">
              <Button 
                onClick={() => setIsDialogOpen(true)}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                Sign up now
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Welcome to Saawi Vision!</DialogTitle>
            <DialogDescription>
              Thank you for your interest. This is a demonstration of our application. 
              In a real application, this would be where you could sign up or log in.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end">
            <Button onClick={() => setIsDialogOpen(false)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;

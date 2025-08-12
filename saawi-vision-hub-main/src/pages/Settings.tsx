
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";

const Settings = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true,
    newsletter: false
  });

  const [theme, setTheme] = useState("light");
  
  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your preferences have been updated successfully.",
    });
  };

  return (
    <div className="py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your account preferences and settings
          </p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Notification Settings</h2>
              <CardDescription>Choose how you want to be notified</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <Checkbox
                      id="notifications-email"
                      checked={notifications.email}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, email: checked === true})
                      }
                    />
                  </div>
                  <div className="ml-3">
                    <label htmlFor="notifications-email" className="text-sm font-medium text-gray-900">
                      Email Notifications
                    </label>
                    <p className="text-sm text-gray-500">
                      Receive email notifications for important updates and activity.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <Checkbox
                      id="notifications-push"
                      checked={notifications.push}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, push: checked === true})
                      }
                    />
                  </div>
                  <div className="ml-3">
                    <label htmlFor="notifications-push" className="text-sm font-medium text-gray-900">
                      Push Notifications
                    </label>
                    <p className="text-sm text-gray-500">
                      Receive push notifications on your device.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <Checkbox
                      id="notifications-sms"
                      checked={notifications.sms}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, sms: checked === true})
                      }
                    />
                  </div>
                  <div className="ml-3">
                    <label htmlFor="notifications-sms" className="text-sm font-medium text-gray-900">
                      SMS Notifications
                    </label>
                    <p className="text-sm text-gray-500">
                      Receive text messages for critical alerts.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <Checkbox
                      id="notifications-newsletter"
                      checked={notifications.newsletter}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, newsletter: checked === true})
                      }
                    />
                  </div>
                  <div className="ml-3">
                    <label htmlFor="notifications-newsletter" className="text-sm font-medium text-gray-900">
                      Marketing Emails
                    </label>
                    <p className="text-sm text-gray-500">
                      Receive our newsletter and promotional offers.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-gray-900">Display Settings</h2>
              <CardDescription>Customize your visual experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-900">Theme</label>
                  <div className="mt-2 space-x-4">
                    <Button
                      variant={theme === "light" ? "default" : "outline"}
                      onClick={() => setTheme("light")}
                    >
                      Light
                    </Button>
                    <Button
                      variant={theme === "dark" ? "default" : "outline"}
                      onClick={() => setTheme("dark")}
                    >
                      Dark
                    </Button>
                    <Button
                      variant={theme === "system" ? "default" : "outline"}
                      onClick={() => setTheme("system")}
                    >
                      System
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button onClick={handleSave}>Save Settings</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

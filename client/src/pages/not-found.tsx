import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout";
import { AlertCircle, Home } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, navigate] = useLocation();

  return (
    <Layout title="Page Not Found">
      <div className="flex items-center justify-center min-h-[60vh] px-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <AlertCircle className="mx-auto h-16 w-16 text-red-500 mb-4" />
              <h1 className="text-3xl font-bold text-foreground mb-2">404</h1>
              <h2 className="text-xl font-semibold text-foreground mb-4">Page Not Found</h2>
              
              <p className="text-muted-foreground mb-6">
                Sorry, the page you are looking for doesn't exist or has been moved.
              </p>

              <Button 
                onClick={() => navigate("/")}
                className="w-full"
                data-clickable="true"
              >
                <Home className="mr-2 h-4 w-4" />
                Go Back Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

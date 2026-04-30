import { FormEvent, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { api } from "@/lib/api";
import { toast } from "sonner";

const Join = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    city: "",
    profession: "",
    experienceYears: "",
    about: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [lastError, setLastError] = useState<string | null>(null);

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setLastError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLastError(null);

    try {
      setSubmitting(true);
      await api.submitJoinRequest({
        full_name: formData.fullName.trim(),
        phone: formData.phone.trim(),
        city: formData.city.trim(),
        profession: formData.profession.trim(),
        experience_years: Number(formData.experienceYears),
        about: formData.about.trim(),
      });
      toast.success("Saved on your computer (see backend/data/worker_join_requests.json)");
      setFormData({
        fullName: "",
        phone: "",
        city: "",
        profession: "",
        experienceYears: "",
        about: "",
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Open the browser console (F12) for details.";
      const hint =
        message.includes("fetch") || message.includes("Failed to fetch")
          ? "\n\nStart the backend: open a terminal in the project folder and run:\n  npm run backend\n\nOr run both frontend + backend together:\n  npm run dev:full"
          : "";
      setLastError(message + hint);
      toast.error("Could not save — is the backend running?");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="container py-10 max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Join as Worker</h1>
        <p className="text-muted-foreground mb-6">
          No cloud setup needed. Your answers are saved by the local API into a JSON file on this machine.
        </p>

        <Alert className="mb-6">
          <AlertTitle>How to run</AlertTitle>
          <AlertDescription className="text-sm space-y-2">
            <p>
              In the project folder, run <code className="rounded bg-muted px-1">npm run dev:full</code> — that starts the
              website and the API together.
            </p>
            <p>
              Or use two terminals: <code className="rounded bg-muted px-1">npm run backend</code> then{" "}
              <code className="rounded bg-muted px-1">npm run dev</code>.
            </p>
            <p className="text-muted-foreground">
              Submissions file: <code className="text-xs">backend/data/worker_join_requests.json</code>
            </p>
          </AlertDescription>
        </Alert>

        <Card className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="profession">Profession</Label>
                <Input
                  id="profession"
                  value={formData.profession}
                  onChange={(e) => handleChange("profession", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experienceYears">Years of Experience</Label>
                <Input
                  id="experienceYears"
                  type="number"
                  min={0}
                  value={formData.experienceYears}
                  onChange={(e) => handleChange("experienceYears", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="about">About your work</Label>
              <Textarea
                id="about"
                rows={4}
                value={formData.about}
                onChange={(e) => handleChange("about", e.target.value)}
                required
              />
            </div>

            {lastError && (
              <Alert variant="destructive">
                <AlertTitle>What went wrong</AlertTitle>
                <AlertDescription className="whitespace-pre-wrap text-sm">{lastError}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Join;

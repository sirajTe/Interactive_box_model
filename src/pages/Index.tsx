import { useState } from "react";
import { BoxGrid } from "@/components/BoxGrid";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const Index = () => {
  const [inputValue, setInputValue] = useState("");
  const [boxCount, setBoxCount] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [layoutType, setLayoutType] = useState<"grid" | "c-shape">("grid");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(inputValue);

    if (isNaN(num)) {
      setError("Please enter a valid number");
      setBoxCount(null);
      return;
    }

    if (num < 5 || num > 25) {
      setError("Number must be between 5 and 25");
      setBoxCount(null);
      return;
    }

    setError("");
    setBoxCount(num);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary to-background p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center space-y-2 ">
          <h1 className="text-5xl font-bold bg-[var(--gradient-primary)] bg-clip-text text-transparent">
            Interactive Box Grid
          </h1>
          <p className="text-muted-foreground text-lg">
            Click boxes to turn them green, watch them revert in reverse order!
          </p>
        </header>

        <Card className="shadow-[var(--shadow-card)] border-border/50">
          <CardHeader>
            <CardTitle>Configuration</CardTitle>
            <CardDescription>
              Enter a number between 5 and 25 to generate interactive boxes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="box-count">Number of Boxes (N)</Label>
                <div className="flex gap-2">
                  <Input
                    id="box-count"
                    type="number"
                    min="5"
                    max="25"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter a number (5-25)"
                    className="flex-1"
                  />
                  <Button
                    type="submit"
                    className="bg-[var(--gradient-primary)]"
                  >
                    Generate
                  </Button>
                </div>
                {error && (
                  <p className="text-sm text-destructive font-medium">
                    {error}
                  </p>
                )}
              </div>
            </form>

            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="layout-toggle" className="text-base">
                  C-Shape Layout
                </Label>
                <p className="text-sm text-muted-foreground">
                  Arrange boxes in a 'C' pattern
                </p>
              </div>
              <Switch
                id="layout-toggle"
                checked={layoutType === "c-shape"}
                onCheckedChange={(checked) =>
                  setLayoutType(checked ? "c-shape" : "grid")
                }
              />
            </div>
          </CardContent>
        </Card>

        {boxCount !== null && (
          <Card className="shadow-[var(--shadow-card)] border-border/50">
            <CardHeader>
              <CardTitle>
                {boxCount} Box{boxCount !== 1 ? "es" : ""} -{" "}
                {layoutType === "c-shape" ? "C-Shape" : "Grid"} Layout
              </CardTitle>
              <CardDescription>
                Click any red box to turn it green. Once all boxes are green,
                they'll automatically revert to red one by one in reverse order.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center py-8">
              <BoxGrid count={boxCount} layoutType={layoutType} />
            </CardContent>
          </Card>
        )}

        {!boxCount && (
          <Card className="shadow-[var(--shadow-card)] border-border/50 border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                <span className="text-3xl">🎯</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Ready to Start?</h3>
                <p className="text-muted-foreground max-w-md">
                  Enter a number above to generate your interactive box grid.
                  Try different numbers and layouts to see how they work!
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
};

export default Index;

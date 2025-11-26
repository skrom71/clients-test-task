import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="container mx-auto py-8">
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">CRM System</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Управління клієнтами та угодами
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 w-full max-w-2xl">
          <Card className="flex flex-col h-full">
            <CardHeader>
              <CardTitle>Клієнти</CardTitle>
              <CardDescription>
                Створюйте, редагуйте та видаляйте клієнтів
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <Link href="/clients" className="mt-auto">
                <Button className="w-full">Перейти до клієнтів</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="flex flex-col h-full">
            <CardHeader>
              <CardTitle>Угоди</CardTitle>
              <CardDescription>
                Управляйте угодами та їх статусами
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <Link href="/deals" className="mt-auto">
                <Button className="w-full">Перейти до угод</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

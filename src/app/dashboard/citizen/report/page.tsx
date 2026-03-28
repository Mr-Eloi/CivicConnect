"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@/trpc/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, ArrowLeft, Camera, MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const issueSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.enum(["ROADS", "WATER", "SANITATION", "ELECTRICITY", "PUBLIC_SAFETY"]),
  location: z.string().optional(),
  imageUrl: z.string().optional(),
});

type IssueInput = z.infer<typeof issueSchema>;

export default function ReportIssuePage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<IssueInput>({
    resolver: zodResolver(issueSchema),
  });

  const createMutation = api.issue.create.useMutation({
    onSuccess: () => {
      router.push("/dashboard/citizen?success=true");
    },
    onError: (err) => {
      setError(err.message);
    },
  });

  const onSubmit = (data: IssueInput) => {
    setError(null);
    createMutation.mutate({
      ...data,
      imageUrl: base64Image ?? undefined,
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError("Image size must be less than 2MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setBase64Image(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/citizen">
          <Button variant="ghost" size="icon" className="text-neutral-400 h-9 w-9 border border-neutral-800 rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Report an Issue</h1>
      </div>

      <Card className="border-neutral-800 bg-neutral-900/50 backdrop-blur-sm shadow-xl">
        <CardHeader>
          <CardTitle className="text-xl">Tell us what&apos;s wrong</CardTitle>
          <CardDescription className="text-neutral-400">
            Provide as much detail as possible to help us resolve the issue faster.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-md text-red-500 text-sm">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="title" className="text-neutral-300">Issue Title</Label>
              <Input id="title" placeholder="e.g. Large pothole on Main St" className="bg-neutral-950 border-neutral-800 text-white h-11" {...register("title")} />
              {errors.title && <p className="text-red-500 text-xs">{errors.title.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-neutral-300">Category</Label>
                <select 
                  className="flex h-11 w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  {...register("category")}
                >
                  <option value="ROADS">Roads & Infrastructure</option>
                  <option value="WATER">Water & Plumbing</option>
                  <option value="SANITATION">Sanitation & Waste</option>
                  <option value="ELECTRICITY">Electricity & Lighting</option>
                  <option value="PUBLIC_SAFETY">Public Safety</option>
                </select>
                {errors.category && <p className="text-red-500 text-xs">{errors.category.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="location" className="text-neutral-300">Location (Optional)</Label>
                <div className="relative">
                  <Input id="location" placeholder="Street address or landmark" className="bg-neutral-950 border-neutral-800 text-white h-11 pl-10" {...register("location")} />
                  <MapPin className="absolute left-3 top-2.5 w-5 h-5 text-neutral-500" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-neutral-300">Description</Label>
              <Textarea id="description" placeholder="Describe the issue in detail..." className="bg-neutral-950 border-neutral-800 text-white min-h-[120px] resize-none" {...register("description")} />
              {errors.description && <p className="text-red-500 text-xs">{errors.description.message}</p>}
            </div>

            <div className="space-y-2">
              <Label className="text-neutral-300">Attachments (Optional)</Label>
              <div className="relative border-2 border-dashed border-neutral-800 rounded-xl p-8 text-center hover:border-neutral-700 transition-colors cursor-pointer group bg-neutral-950 overflow-hidden">
                 <input 
                   type="file" 
                   accept="image/*" 
                   className="absolute inset-0 opacity-0 cursor-pointer z-10" 
                   onChange={handleImageChange}
                 />
                 {base64Image ? (
                   <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-neutral-800">
                      <img src={base64Image} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-sm font-medium">Click to change</span>
                      </div>
                   </div>
                 ) : (
                   <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Camera className="w-6 h-6 text-neutral-500" />
                      </div>
                      <span className="text-sm text-neutral-500">Click to upload or drag photo</span>
                      <span className="text-xs text-neutral-600">JPG, PNG up to 2MB (Base64 storage)</span>
                   </div>
                 )}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between items-center gap-4 bg-neutral-900/20 p-6 border-t border-neutral-800 rounded-b-lg">
            <Button type="button" variant="ghost" onClick={() => router.back()} className="text-neutral-400 hover:text-white">Cancel</Button>
            <Button 
              type="submit" 
              className="bg-indigo-600 hover:bg-indigo-500 text-white h-11 px-8 rounded-xl font-bold transition-all hover:shadow-[0_0_20px_rgba(79,70,229,0.3)]"
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : "Submit Report"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

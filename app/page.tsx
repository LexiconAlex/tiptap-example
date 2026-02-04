"use client";

import TipTapEditor from "@/components/TipTapEditor";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { createArticle } from "./actions/article";

export default function Home() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<boolean>(false);
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>TipTap Editor Demo</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="edit">
              <TabsList className="mb-4">
                <TabsTrigger value="edit">Edit</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="storage">Storage</TabsTrigger>
              </TabsList>
              <TabsContent value="edit" className="space-y-4">
                <Input
                  placeholder="Title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <TipTapEditor content={content} onUpdate={setContent} />
              </TabsContent>
              <TabsContent value="preview">
                <div className="border rounded-lg p-6 min-h-150">
                  <div className="prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl m-5 focus:outline-none">
                    <h1>{title || "No title provided"}</h1>
                    <div
                      dangerouslySetInnerHTML={{
                        __html: content || "<p>No content provided...</p>",
                      }}
                    ></div>
                  </div>
                </div>
                <Button
                  onClick={async () => {
                    setStatus(await createArticle(title, content));
                  }}
                >
                  Hello
                </Button>
                {status && "Article saved"}
              </TabsContent>
              <TabsContent value="storage">
                <div className="border rounder-lg p-4 min-h-150 font-mono text-sm">
                  <div className="prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl m-5 focus:outline-none">
                    <pre className="whitespace-pre-wrap">
                      {JSON.stringify(
                        {
                          id: 123,
                          title: title || null,
                          content: content || null,
                        },
                        null,
                        2,
                      )}
                    </pre>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

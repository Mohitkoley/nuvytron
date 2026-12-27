import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/site/blocks";
import { formatDate, getPost, posts } from "@/lib/posts";
import { fill } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post
    ? {
        title: fill(post.title),
        description: fill(post.excerpt),
        openGraph: { type: "article", publishedTime: post.date },
      }
    : {};
}

const isStepHeading = (text: string) => /^\d+\.\s/.test(text) && text.length < 70;

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <article className="glow-tr">
        <div className="mx-auto flex max-w-3xl flex-col gap-5 px-5 py-[clamp(48px,6vw,88px)]">
          <Link href="/blog" className="text-blue w-fit py-1 text-sm font-bold hover:underline">
            ← All posts
          </Link>
          <h1 className="h1">{fill(post.title)}</h1>
          <p className="text-dim font-label border-b pb-7 text-[13px]">
            {post.category} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readTime}
          </p>
          {post.body.map((block, i) => {
            const text = fill(block.text);
            if (block.type === "h2") {
              return (
                <h2 key={i} className="text-heading mt-6 text-[26px] leading-tight font-bold tracking-tight">
                  {text}
                </h2>
              );
            }
            if (block.type === "h3" || isStepHeading(text)) {
              return (
                <h3 key={i} className="text-heading mt-3 text-xl font-semibold">
                  {text}
                </h3>
              );
            }
            return (
              <p key={i} className="text-muted-foreground text-[17px] leading-[1.75] whitespace-pre-line">
                {text}
              </p>
            );
          })}
        </div>
      </article>
      <CtaBand />
    </>
  );
}

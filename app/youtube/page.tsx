import Link from "next/link";

const YouTubePlaylist = () => {
    return (
      <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">YouTube Playlist</h1>
        <p className="text-muted-foreground text-lg">
          Watch our curated YouTube playlists covering style tips, outfit ideas, and behind the scenes at SHOP.CO.
        </p>
        
          <Link href="https://youtube.com"
          target="_blank"
          className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:opacity-80"
        >
          Watch on YouTube
        </Link>
      </main>
    );
  };
  export default YouTubePlaylist;
import React, { useState, useEffect } from "react";

const PhotosList = () => {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const fetchPhotos = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/photos?_limit=20&_page=${page}`
      );
      const data = await res.json();
      if (data.length === 0) {
        setHasMore(false);
      } else {
        setPhotos((prev) => [...prev, ...data]);
      }
    } catch (err) {
      console.error("Xato:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, [page]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 400 &&
        !loading &&
        hasMore
      ) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        Down Scroll Photos
      </h1>

      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="bg-white/10 p-2 rounded-xl hover:bg-white/20 transition shadow-md backdrop-blur-md"
          >
            <img
              src={photo.thumbnailUrl}
              alt={photo.title}
              className="rounded-lg w-full h-40 object-cover"
            />
            <p className="text-sm mt-2 text-gray-300 line-clamp-2">
              {photo.title}
            </p>
          </div>
        ))}
      </div>

      {loading && (
        <div className="flex justify-center items-center py-8">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="ml-3 text-blue-300 font-medium">Yuklanmoqda...</span>
        </div>
      )}

      {!hasMore && (
        <p className="text-center text-gray-400 py-6">
          Barcha rasm yuklandi ✅
        </p>
      )}
    </div>
  );
};

export default PhotosList;

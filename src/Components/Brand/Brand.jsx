const Brand = () => {
  const brands = [
    { id: 1, image: "/src/assets/image-from-rawpixel-id-2384735-original 1.png" },
    { id: 2, image: "/src/assets/image-from-rawpixel-id-2384735-original 1.png" },
    { id: 3, image: "/src/assets/image-from-rawpixel-id-2384735-original 1.png" },
    { id: 4, image: "/src/assets/image-from-rawpixel-id-2384735-original 1.png" },
    { id: 5, image: "/src/assets/image-from-rawpixel-id-2384735-original 1.png" },
    { id: 6, image: "/src/assets/image-from-rawpixel-id-2384735-original 1.png" },
    { id: 7, image: "/src/assets/image-from-rawpixel-id-2384735-original 1.png" },
  ];

  return (
    <div className="lg:container mx-auto py-10">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 items-center justify-items-center">
        {brands.map((brand) => (
          <div
            key={brand.id}
            className="flex items-center justify-center w-24 h-24 md:w-28 md:h-28 bg-white shadow-sm rounded-xl hover:shadow-md transition-all duration-200"
          >
            <img
              src={brand.image}
              alt="brand"
              className="w-20 h-20 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brand;

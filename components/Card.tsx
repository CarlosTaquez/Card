export default function Card() {
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden border border-red-400 shadow-lg bg-white">
      
      {/* Imagen */}
      <img
        src="/mountains.png"
        alt="Red Heaven"
        className="w-full h-48 object-cover"
      />

      {/* Contenido */}
      <div className="p-5">
        <h2 className="text-xl font-bold mb-2">
          Red Heaven
        </h2>

        <p className="text-gray-600 text-sm mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
          Voluptatibus quia, nulla! Maiores et perferendis eaque.
        </p>

        <div className="flex gap-2">
          <span className="bg-red-100 text-red-600 text-xs px-3 py-1 rounded-full">
            #tailwind
          </span>
          <span className="bg-red-100 text-red-600 text-xs px-3 py-1 rounded-full">
            #frontendEverything
          </span>
        </div>
      </div>
    </div>
  )
}

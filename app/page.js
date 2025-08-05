// // Use this as `app/page.js` or `pages/index.js` based on your router setup

// export default function Home() {
//   const containers = [
//     { title: "Container 1", content: "This is the full content of Container 1" },
//     { title: "Container 2", content: "This is the full content of Container 2" },
//     { title: "Container 3", content: "This is the full content of Container 3" },
//     { title: "Container 4", content: "This is the full content of Container 4" },
//     { title: "Container 5", content: "This container is always fully visible" },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-100 p-8 flex flex-col gap-4 items-center">
//       {containers.map((container, index) => (
//         <div
//           key={index}
//           className={`w-[300px] bg-white rounded shadow transition-all overflow-hidden duration-300 cursor-pointer group
//             ${index === 4 ? "h-auto" : "h-12 hover:h-32"}`}
//         >
//           <div className="p-4 font-semibold">{container.title}</div>
//           {index === 4 ? (
//             <div className="px-4 pb-4 text-gray-600">{container.content}</div>
//           ) : (
//             <div className="px-4 pb-4 text-gray-600 hidden group-hover:block">
//               {container.content}
//             </div>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }



// pages/containers.js
export default function ContainersPage() {
  const containers = [
    { id: 1, title: 'Container 1', content: 'This is the full content of container 1' },
    { id: 2, title: 'Container 2', content: 'This is the full content of container 2' },
    { id: 3, title: 'Container 3', content: 'This is the full content of container 3' },
    { id: 4, title: 'Container 4', content: 'This is the full content of container 4' },
    { id: 5, title: 'Container 5', content: 'This is the full content of container 5' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <div className="w-full max-w-md">
        <p>Hello world</p>
        {containers.map((container, index) => (
          <div
            key={container.id}
            className={`overflow-hidden transition-all duration-300 bg-white border border-gray-300 ${
              index < 4
                ? 'h-12 hover:h-32 cursor-pointer'
                : 'h-32'
            }`}
          >
            <div className="p-3 font-bold text-gray-800">{container.title}</div>
            <h1>This is code that I (Poorna) changed and pushed into git</h1>
            <div className="px-3 pb-3 text-gray-600">
              {container.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

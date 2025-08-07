export default function Projects() {
  return (
    <section id="projects" className="py-16 px-4 bg-gray-900 text-white">
      <h2 className="text-3xl font-bold mb-4 text-center">Projects</h2>
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h3 className="text-xl font-semibold">Katha</h3>
          <p>A full-stack stock insights app using React, Tailwind, Express, and MongoDB.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold">College Finder</h3>
          <p>React + Python app recommending colleges based on JEE scores.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Solar Study</h3>
          <p>Subscription-based learning platform with Stripe payments.</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Pathfinder Visualizer</h3>
          <p>Visualization of BFS, DFS, Dijkstra, A* with animations and randomized walls.</p>
        </div>
      </div>
    </section>
  );
}
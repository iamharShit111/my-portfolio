export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <h1 className="text-6xl font-bold">Harshit Gupta</h1>
      <p className="mt-2 text-xl text-gray-300">Frontend Developer</p>
      <p className="mt-4 text-gray-400">Yamunanagar, Haryana, India</p>
      <div className="mt-4 flex gap-4">
        <a href="mailto:harshitt.gupta.101@gmail.com" className="hover:underline">Email</a>
        <a href="https://www.linkedin.com/in/harshit10gupta/" target="_blank">LinkedIn</a>
        <a href="https://github.com/iamharShit111" target="_blank">GitHub</a>
      </div>
    </section>
  );
}
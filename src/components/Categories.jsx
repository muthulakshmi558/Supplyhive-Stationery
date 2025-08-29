// components/Categories.jsx
import NoteImg from "../assets/images/note.png"; // your notepad+pen image

const HomeCategories = () => {
  return (
    <section className="w-full bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8">
        
        {/* Left Content */}
        <div className="flex-1 space-y-6">
          {/* 1 */}
          <div>
            <h3 className="text-lg md:text-xl font-bold text-black">
              1. Writing Essentials
            </h3>
            <p className="text-gray-700 mt-2">
              From everyday ballpoint pens to premium gel pens and highlighters,
              our writing tools ensure clarity, comfort, and reliability. Perfect
              for classrooms, offices, or creative spaces, these essentials are
              built to support productivity and expression at every level.
            </p>
          </div>

          {/* 2 */}
          <div>
            <h3 className="text-lg md:text-xl font-bold text-black">
              2. Paper Products
            </h3>
            <p className="text-gray-700 mt-2">
              Whether it’s notebooks, notepads, printer paper, or sticky notes,
              our paper supplies cover every need. Designed for durability and
              smooth performance, these products are ideal for note-taking,
              organizing, printing, or planning in any setting.
            </p>
          </div>

          {/* 3 */}
          <div>
            <h3 className="text-lg md:text-xl font-bold text-black">
              3. Classroom & Office Tools
            </h3>
            <p className="text-gray-700 mt-2">
              Keep workspaces equipped and efficient with rulers, staplers,
              scissors, erasers, and more. These tools bring order and precision
              to daily tasks, making them indispensable in both educational and
              professional environments.
            </p>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <img
            src={NoteImg}
            alt="Notebook and Pen"
            className="w-80 md:w-[400px] h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeCategories;

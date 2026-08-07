import { motion } from "framer-motion";
import gallery1 from "@/assets/Gallery-1.jpg";
import gallery2 from "@/assets/Gallery-2.jpg";
import gallery3 from "@/assets/Gallery-3.jpg";
import gallery4 from "@/assets/Gallery-4.jpg";

const images = [
  { src: gallery1, alt: "Gallery photo 1", span: "md:col-span-2 md:row-span-2" },
  { src: gallery2, alt: "Gallery photo 2", span: "" },
  { src: gallery3, alt: "Gallery photo 3", span: "" },
  { src: gallery4, alt: "Gallery photo 4", span: "" },
];

const GallerySection = () => {
  return (
    <section className="wedding-section bg-card" id="gallery">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <motion.p
            className="wedding-subheading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Our Moments
          </motion.p>
          <motion.h2
            className="wedding-heading mt-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Gallery
          </motion.h2>
          <motion.div
            className="wedding-divider"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((img, index) => (
            <motion.div
              key={img.alt}
              className={`overflow-hidden group ${img.span}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;

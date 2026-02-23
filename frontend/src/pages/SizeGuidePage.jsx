import React from 'react';
import { motion } from 'framer-motion';

const SizeGuidePage = () => {
  const sizeChart = [
    { size: 'XS', chest: '34-36', waist: '26-28', hips: '34-36' },
    { size: 'S', chest: '36-38', waist: '28-30', hips: '36-38' },
    { size: 'M', chest: '38-40', waist: '30-32', hips: '38-40' },
    { size: 'L', chest: '40-42', waist: '32-34', hips: '40-42' },
    { size: 'XL', chest: '42-44', waist: '34-36', hips: '42-44' },
    { size: 'XXL', chest: '44-46', waist: '36-38', hips: '44-46' },
  ];

  const pantsChart = [
    { size: '28', waist: '28', inseam: '30' },
    { size: '30', waist: '30', inseam: '30' },
    { size: '32', waist: '32', inseam: '32' },
    { size: '34', waist: '34', inseam: '32' },
    { size: '36', waist: '36', inseam: '32' },
  ];

  return (
    <div className="min-h-screen" data-testid="size-guide-page">
      {/* Header */}
      <motion.div
        className="px-8 md:px-16 pt-8 pb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2 block">
          Fit Guide
        </span>
        <h1 
          className="text-5xl md:text-7xl font-bold uppercase tracking-tight"
          style={{ fontFamily: 'Anton, sans-serif' }}
        >
          Size <span className="text-white/30">Guide</span>
        </h1>
        <p className="text-white/60 max-w-lg mt-4 font-serif italic">
          Find your perfect fit with our comprehensive size guide. All measurements are in inches.
        </p>
      </motion.div>

      <div className="px-8 md:px-16 pb-20">
        <div className="max-w-4xl">
          {/* How to Measure */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <h2 
              className="text-2xl font-bold uppercase tracking-tight mb-6"
              style={{ fontFamily: 'Anton, sans-serif' }}
            >
              How to Measure
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-bold uppercase tracking-wider mb-2">Chest</h3>
                <p className="text-white/60 text-sm">
                  Measure around the fullest part of your chest, keeping the tape horizontal.
                </p>
              </div>
              <div>
                <h3 className="font-bold uppercase tracking-wider mb-2">Waist</h3>
                <p className="text-white/60 text-sm">
                  Measure around your natural waistline, keeping the tape comfortably loose.
                </p>
              </div>
              <div>
                <h3 className="font-bold uppercase tracking-wider mb-2">Hips</h3>
                <p className="text-white/60 text-sm">
                  Measure around the fullest part of your hips and buttocks.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Tops Size Chart */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-16"
          >
            <h2 
              className="text-2xl font-bold uppercase tracking-tight mb-6"
              style={{ fontFamily: 'Anton, sans-serif' }}
            >
              Tops & Hoodies
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-white text-black">
                    <th className="py-4 px-6 text-left text-xs font-bold uppercase tracking-wider">Size</th>
                    <th className="py-4 px-6 text-left text-xs font-bold uppercase tracking-wider">Chest (in)</th>
                    <th className="py-4 px-6 text-left text-xs font-bold uppercase tracking-wider">Waist (in)</th>
                    <th className="py-4 px-6 text-left text-xs font-bold uppercase tracking-wider">Hips (in)</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map((row, index) => (
                    <tr key={row.size} className={index % 2 === 0 ? 'bg-white/5' : 'bg-transparent'}>
                      <td className="py-4 px-6 font-bold">{row.size}</td>
                      <td className="py-4 px-6 font-mono text-white/60">{row.chest}</td>
                      <td className="py-4 px-6 font-mono text-white/60">{row.waist}</td>
                      <td className="py-4 px-6 font-mono text-white/60">{row.hips}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.section>

          {/* Pants Size Chart */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-16"
          >
            <h2 
              className="text-2xl font-bold uppercase tracking-tight mb-6"
              style={{ fontFamily: 'Anton, sans-serif' }}
            >
              Pants & Joggers
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-white text-black">
                    <th className="py-4 px-6 text-left text-xs font-bold uppercase tracking-wider">Size</th>
                    <th className="py-4 px-6 text-left text-xs font-bold uppercase tracking-wider">Waist (in)</th>
                    <th className="py-4 px-6 text-left text-xs font-bold uppercase tracking-wider">Inseam (in)</th>
                  </tr>
                </thead>
                <tbody>
                  {pantsChart.map((row, index) => (
                    <tr key={row.size} className={index % 2 === 0 ? 'bg-white/5' : 'bg-transparent'}>
                      <td className="py-4 px-6 font-bold">{row.size}</td>
                      <td className="py-4 px-6 font-mono text-white/60">{row.waist}</td>
                      <td className="py-4 px-6 font-mono text-white/60">{row.inseam}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.section>

          {/* Fit Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="p-6 bg-white/5"
          >
            <h3 className="font-bold uppercase tracking-wider mb-2">Note on Fit</h3>
            <p className="text-white/60">
              Our garments are designed with a relaxed, oversized fit. If you prefer a more fitted look, we recommend sizing down. For an even more oversized aesthetic, size up.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SizeGuidePage;

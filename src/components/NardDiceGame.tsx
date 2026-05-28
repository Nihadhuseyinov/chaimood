import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, RotateCcw } from 'lucide-react';

interface DiceResult {
  die1: number;
  die2: number;
  traditionalName: string;
  amiComment: string;
}

const TRADITIONAL_DICE_NAMES: { [key: string]: string } = {
  '1-1': 'Yaqoşa (Yək-Qoşa)',
  '2-2': 'Dü-Bara',
  '3-3': 'Se-Qoşa',
  '4-4': 'Cah-Qoşa',
  '5-5': 'Pənc-Qoşa',
  '6-6': 'Şeş-Qoşa',
  '2-1': 'Dü-Yək',
  '1-2': 'Dü-Yək',
  '3-1': 'Se-Yək',
  '1-3': 'Se-Yək',
  '3-2': 'Se-Dü',
  '2-3': 'Se-Dü',
  '4-1': 'Cah-Yək',
  '1-4': 'Cah-Yək',
  '4-2': 'Cah-Dü',
  '2-4': 'Cah-Dü',
  '4-3': 'Cah-Se',
  '3-4': 'Cah-Se',
  '5-1': 'Pənc-Yək',
  '1-5': 'Pənc-Yək',
  '5-2': 'Pənc-Dü',
  '2-5': 'Pənc-Dü',
  '5-3': 'Pənc-Se',
  '3-5': 'Pənc-Se',
  '5-4': 'Pənc-Cah',
  '4-5': 'Pənc-Cah',
  '6-1': 'Şeş-Yək',
  '1-6': 'Şeş-Yək',
  '6-2': 'Şeş-Dü',
  '2-6': 'Şeş-Dü',
  '6-3': 'Şeş-Se',
  '3-6': 'Şeş-Se',
  '6-4': 'Şeş-Cah',
  '4-6': 'Şeş-Cah',
  '6-5': 'Şeş-Pənc',
  '5-6': 'Şeş-Pənc',
};

const AMI_COMMENTS: { [key: string]: string } = {
  '6-6': 'Aycanım! Şeş-qoşa! Əsl məhəllə şahısan ki sən qadası. Bir dənə pürrəngi çay mən tərəfdən ismarışdır sənə!',
  '5-5': 'Pənc-qoşa deyərlər buna! Nərdin dadı burda çıxır. Oyun sənin tərəfə döndü!',
  '1-1': 'Yaqoşa gəldi. Bəxtin bir az dəm ala bilsəydi, əla olardı! Bir çay iç, qabağa get.',
  '6-5': 'Şeş-Pənc! Oyunda ən məşhur fənddir bu, rəqibin canını sıxacaqsan qadası!',
  '2-2': 'Dü-Bara! Yavaş-yavaş, aram-aram oynayasan, xal qazanasan.',
  '3-3': 'Se-Qoşa! Gözəl gəldi! Görək rəqib hara qaça bilir bu vəziyyətdə.',
  '4-4': 'Cah-Qoşa! Müdafiəni möhkəm qurdun qaqaş, halal olsun.',
  'default_double': 'Qoşa gəldi! Bir dənə də əlavə gediş elə bəxtin parıldasın!',
  'default_simple': 'Yaxşı gedişdir, amma gələn dəfə mütləq şeş-qoşa gözləyirəm səndən!'
};

export default function NardDiceGame() {
  const [isRolling, setIsRolling] = useState(false);
  const [result, setResult] = useState<DiceResult | null>(null);

  const rollDice = () => {
    setIsRolling(true);
    setResult(null);

    setTimeout(() => {
      const die1 = Math.floor(Math.random() * 6) + 1;
      const die2 = Math.floor(Math.random() * 6) + 1;
      
      const key = `${die1}-${die2}`;
      const traditionalName = TRADITIONAL_DICE_NAMES[key] || 'Nərd Gedişi';
      
      // Get comment
      let amiComment = AMI_COMMENTS[key] || AMI_COMMENTS['default_simple'];
      if (die1 === die2 && !AMI_COMMENTS[key]) {
        amiComment = AMI_COMMENTS['default_double'];
      }

      setResult({
        die1,
        die2,
        traditionalName,
        amiComment,
      });
      setIsRolling(false);
    }, 1200);
  };

  const getDots = (num: number) => {
    switch (num) {
      case 1:
        return <div className="w-3 h-3 bg-red-950 rounded-full" />;
      case 2:
        return (
          <div className="flex justify-between w-full h-full p-2 flex-col">
            <div className="w-2.5 h-2.5 bg-red-950 rounded-full self-start" />
            <div className="w-2.5 h-2.5 bg-red-950 rounded-full self-end" />
          </div>
        );
      case 3:
        return (
          <div className="flex justify-between w-full h-full p-2 flex-col">
            <div className="w-2 h-2 bg-red-950 rounded-full self-start" />
            <div className="w-2 h-2 bg-red-950 rounded-full self-center" />
            <div className="w-2 h-2 bg-red-950 rounded-full self-end" />
          </div>
        );
      case 4:
        return (
          <div className="grid grid-cols-2 gap-2 p-2 w-full h-full items-center justify-items-center">
            <div className="w-2 h-2 bg-red-950 rounded-full" />
            <div className="w-2 h-2 bg-red-950 rounded-full" />
            <div className="w-2 h-2 bg-red-950 rounded-full" />
            <div className="w-2 h-2 bg-red-950 rounded-full" />
          </div>
        );
      case 5:
        return (
          <div className="relative w-full h-full p-2">
            <div className="absolute top-2 left-2 w-2 h-2 bg-red-950 rounded-full" />
            <div className="absolute top-2 right-2 w-2 h-2 bg-red-950 rounded-full" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-red-950 rounded-full" />
            <div className="absolute bottom-2 left-2 w-2 h-2 bg-red-950 rounded-full" />
            <div className="absolute bottom-2 right-2 w-2 h-2 bg-red-950 rounded-full" />
          </div>
        );
      case 6:
        return (
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 p-2 w-full h-full justify-items-center items-center">
            <div className="w-2 h-2 bg-red-950 rounded-full" />
            <div className="w-2 h-2 bg-red-950 rounded-full" />
            <div className="w-2 h-2 bg-red-950 rounded-full" />
            <div className="w-2 h-2 bg-red-950 rounded-full" />
            <div className="w-2 h-2 bg-red-950 rounded-full" />
            <div className="w-2 h-2 bg-red-950 rounded-full" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-gradient-to-br from-crimson-900 to-crimson-950 border-2 border-amber-500/30 p-6 rounded-2xl shadow-xl">
      <div className="text-center mb-6">
        <h4 className="font-serif text-2xl text-amber-400 font-semibold tracking-wide">Köhnə Bakı Zərxanası</h4>
        <p className="text-xs text-stone-300 font-sans mt-1">
          Nərd həvəskarları üçün bəxtini sına. Şeş-Qoşa at, xüsusi çay mükafatı qazan!
        </p>
      </div>

      <div className="flex justify-center items-center gap-8 my-8 h-28 relative">
        <AnimatePresence mode="popLayout">
          {isRolling ? (
            <div className="flex gap-8 justify-center items-center">
              {[1, 2].map((id) => (
                <motion.div
                  key={`rolling-die-${id}`}
                  animate={{
                    rotate: [0, 90, 180, 270, 360],
                    y: [0, -15, 0, -15, 0],
                    scale: [1, 1.1, 0.9, 1.1, 1]
                  }}
                  transition={{
                    duration: 1.1,
                    ease: "easeInOut",
                    repeat: 1
                  }}
                  className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-300 border-2 border-amber-600 rounded-xl flex items-center justify-center shadow-lg"
                >
                  <div className="grid grid-cols-2 gap-1 p-2">
                    <div className="w-2 h-2 bg-red-900 rounded-full animate-ping" />
                    <div className="w-2 h-2 bg-red-900 rounded-full" />
                  </div>
                </motion.div>
              ))}
            </div>
          ) : result ? (
            <div className="flex gap-8 justify-center items-center">
              <motion.div
                initial={{ scale: 0.1, rotate: -180, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                className="w-16 h-16 bg-gradient-to-br from-amber-50 to-amber-200 border-2 border-amber-500/50 rounded-xl flex items-center justify-center shadow-md relative"
              >
                {getDots(result.die1)}
              </motion.div>
              <motion.div
                initial={{ scale: 0.1, rotate: 180, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                className="w-16 h-16 bg-gradient-to-br from-amber-50 to-amber-200 border-2 border-amber-500/50 rounded-xl flex items-center justify-center shadow-md relative"
              >
                {getDots(result.die2)}
              </motion.div>
            </div>
          ) : (
            <div className="text-center text-stone-400 font-serif italic text-sm">
              Oyuna başlamaq üçün zərləri atın...
            </div>
          )}
        </AnimatePresence>
      </div>

      {result && !isRolling && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-950/40 border border-amber-500/20 rounded-xl p-4 text-center"
        >
          <div className="text-amber-400 font-serif font-bold text-lg md:text-xl tracking-tight">
            {result.traditionalName}
          </div>
          <div className="text-stone-300 font-sans text-xs mt-2 italic leading-relaxed">
            "{result.amiComment}"
          </div>
        </motion.div>
      )}

      <div className="mt-6 flex justify-center">
        <button
          onClick={rollDice}
          disabled={isRolling}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-serif tracking-wider font-semibold text-sm shadow-md transition-all duration-300 ${
            isRolling
              ? 'bg-amber-600/30 text-stone-400 cursor-not-allowed border-amber-600/20'
              : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-red-950 border border-amber-400 hover:scale-105 active:scale-95 cursor-pointer'
          }`}
        >
          {isRolling ? (
            'Zərlər fırlanır...'
          ) : (
            <>
              <RotateCcw className="w-4 h-4" />
              Zəri At (Şeş-Qoşa!)
            </>
          )}
        </button>
      </div>
    </div>
  );
}

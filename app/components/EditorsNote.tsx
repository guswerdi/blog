import Image from 'next/image';

export default function EditorsNote() {
    return (
        <section className="py-24 px-4 md:px-8 max-w-4xl mx-auto">
            <div className="space-y-8">
                {/* Header */}
                <div className="text-center">
                    <span className="block text-xs font-bold tracking-[0.3em] text-terracotta uppercase mb-6">
                        The Curator's Edit
                    </span>
                    <h2 className="text-4xl md:text-6xl font-playfair text-slate-800 mb-8 leading-tight">
                        "Slowing down <br /> is the new luxury."
                    </h2>
                </div>

                {/* Image */}
                <div className="relative h-[400px] md:h-[500px] w-full">
                    <div className="absolute inset-0 bg-jungle/10 translate-x-4 translate-y-4 rounded-sm" />
                    <div className="relative h-full w-full overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-700 ease-out">
                        <Image
                            src="/images/bali-hero.jpg"
                            alt="Editor in Bali"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Text Content */}
                <div className="space-y-6 text-lg text-slate-600 font-light leading-relaxed text-center md:text-left max-w-3xl mx-auto">
                    <p>
                        Bali has always been a paradox—chaotic yet serene, ancient yet constantly evolving. This season, we are turning our lens towards North Bali, where the jungle still whispers secrets to those willing to listen.
                    </p>
                    <p>
                        In this issue, we explore the sustainable bamboo mansions of Sidemen and the revived coffee culture in Kintamani.
                    </p>
                </div>

                {/* Signature */}
                <div className="text-center mt-12 font-playfair italic text-2xl text-slate-800">
                    Ayu & James
                </div>
            </div>
        </section>
    );
}

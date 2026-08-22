const About = () => {
    return (
        <div>
            {/* Hero band — the mesh gradient is the only decorative system */}
            <section className="relative isolate overflow-hidden rounded-lg bg-canvas px-6 py-16 shadow-l2 sm:px-12 sm:py-20">
                <div
                    aria-hidden="true"
                    className="v-mesh pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[70%] opacity-70"
                />
                <div className="max-w-9xl">
                    <span className="v-eyebrow">About CjayeTech</span>
                    <h1 className="mt-3 text-[36px] leading-[43px] tracking-[-1.8px] text-ink sm:text-display-xl">
                       CjayeTech is a modern e-commerce frontend designed to provide a clean, responsive, and user-friendly shopping experience for browsing and managing products.
                    </h1>

                    <h2 className="mt-9 text-3xl">Features</h2>
                    <p className="mt-5 text-body-lg text-body">
                        
                    </p>
                </div>
            </section>

          
        </div>
    );
};

export default About;

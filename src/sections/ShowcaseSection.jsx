import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ShowcaseSection = () => {
    const sectionRef = useRef(null)
    const project1Ref = useRef(null)
    const project2Ref = useRef(null)
    const project3Ref = useRef(null)

    useEffect(() => {
        const section = sectionRef.current
        const projects = [project1Ref.current, project2Ref.current, project3Ref.current].filter(Boolean)

        if (!section) return

        gsap.set(section, { opacity: 1 })
        gsap.fromTo(
            section,
            { opacity: 0 },
            { opacity: 1, duration: 1.2, ease: 'power2.out' }
        )

        projects.forEach((card, index) => {
            gsap.fromTo(
                card,
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    delay: 0.15 * (index + 1),
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top bottom -=100'
                    }
                }
            )
        })
    }, [])

  return (
    <section id='work' ref={sectionRef} className='app-showcase'>
        <div className='w-full'>
            <div className='showcaselayout'>
                {/* Left */}
                <div className='first-project-wrapper' ref={project1Ref}>
                    <div className='image-wrapper'>
                        <img src="/images/project1.png" alt="Engine"/>
                    </div>
                    <div className='text-content'>
                        <h2>A Lightweight Java 2D Game Engine with Integrated In-Game Level Editor</h2>
                        <p className='text-white-50 md:text-xl'>It ships with a fully featured in-game level editor that lets you place tiles, prefabs, sounds, and tweak object properties in real-time — all without leaving the running game window.</p>
                    </div>
                </div>
                {/* Right */}
                <div className='project-list-wrapper overflow-hidden'>
                    <div className='project' ref={project2Ref}>
                        <div className='image-wrapper bg-[#ffefdb]'>
                            <img src="images/project2.png" alt="AI Email Assistant" />
                        </div>
                        <h2>AI Email Assistant</h2>
                    </div>

                    <div className='project' ref={project3Ref}>
                        <div className='image-wrapper bg-[#ffe7eb]'>
                            <img src="images/project3.png" alt="FaceLens" />
                        </div>
                        <h2>AI-Powered Event Photography Management & Distribution System</h2>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default ShowcaseSection

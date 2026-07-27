import CountUp from 'react-countup'
import { counterItems } from '../constants'

const CountUpComponent = CountUp.default || CountUp

const AnimatedCounter = () => {
  return (
    <div id="counter" className='padding-x-lg xl:mt-0 -mt-28 md:-mt-12'>
      <div className="mx-auto grid-4-cols">
        {counterItems.map((item) => (
            <div key={item.label} className='bg-zinc-900 rounded-lg p-10 flex flex-col justify-center'>
                <div className="counter-number text-white text-5xl font-bold mb-2">
                <CountUpComponent suffix={item.suffix} end={item.value} enableScrollSpy={true} scrollSpyOnce={true} />
                </div>
                <div className='text-white-50 text-lg'>{item.label}</div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default AnimatedCounter

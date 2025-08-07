import { useEffect, useRef, useState } from "react"

export default function Carrousel() {

    const [items, setItems] = useState([]);
    const [active, setActive] = useState(0); //active item
    const [hover, setHover] = useState(null); //hover item
    const rotate = useRef(true);

    //get items from server or set manually
    useEffect(() => {
        setItems([
            {title : 'item 1', text : 'text 1'},
            {title : 'item 2', text : 'text 2'},
            {title : 'item 3', text : 'text 3'},
            {title : 'item 4', text : 'text 4'},
            {title : 'item 5', text : 'text 5'},
            {title : 'item 6', text : 'text 6'}
        ]);
    }, [])

    //rotate
    useEffect(() => {
        if(rotate.current){
            setTimeout(() => {
                setActive(active === items.length - 1 ? 0 : active + 1);
            }, 4000)
        }
    }, [active])

    const calculateTop = (key) => {
        const radius = 250;
        const correct = key === active || key === hover ? radius - 20 : radius - 5;
        return correct - (Math.sin((360/items.length) * key * Math.PI/180) * 250);
    }

    const calculateLeft = (key) => {
        const radius = 250;
        const correct = key === active || key === hover ? radius - 20 : radius - 5;
        return correct + (Math.cos((360/items.length) * key * Math.PI/180) * 250);
    }

    const handleClick = (e) => {
        rotate.current = false;
        setActive(parseInt(e.target.id));
    }

    return <div
        className="fixed top-0 start-0 w-full h-[100vh] flex bg-[#89a7df]"
    >
        <div
            className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] flex rounded-full"
            style={{
                background : 'linear-gradient(133.04deg, rgb(137, 167, 223) -2.77%, rgb(188, 209, 251) 125.15%)'
            }}
        />
        <div
            className="flex items-center justify-center w-[500px] h-[500px] rounded-full absolute border border-white top-1/2 start-1/2 -translate-y-1/2 -translate-x-1/2 box-content transition-all duration-300 z-100"
            style={{
                rotate : (active * (360/items.length)) + 'deg'
            }}
        >
            {
                items.map((item, key) => (
                    <>
                        <h3
                            className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl w-[500px'] flex items-center justify-center font-bold text-white animate-opacity"
                            style={{
                                display : key === active ? 'flex' : 'none',
                                rotate : (active * (360/items.length) * -1) + 'deg'
                            }}
                        >
                            {item.text}
                        </h3>
                        <div
                            key={key}
                            className="absolute border border-white bg-white rounded-full flex items-center justify-center text-white transition-all duration-300"
                            style={{
                                top : calculateTop(key),
                                left : calculateLeft(key),
                                width : key === active || key === hover ? 40 : 10,
                                height : key === active || key === hover ? 40 : 10,
                                rotate : (active * (360/items.length) * -1) + 'deg'
                            }}
                        >
                            <span
                                id={key}
                                className="w-full h-full flex items-center justify-center text-black cursor-pointer"
                                onMouseOver={() => setHover(key)}
                                onMouseLeave={() => setHover(null)}
                                onClick={handleClick}
                            >
                                {((key === active || key === hover) && key + 1)}
                            </span>
                            <span
                                style={{
                                    display : (key === active || key === hover) ? '' : 'none'
                                }}
                                className="absolute start-[44px] w-20 animate-opacity"
                            >
                                {item.title}
                            </span>
                        </div>
                    </>
                ))
            }
        </div>
    </div>
}
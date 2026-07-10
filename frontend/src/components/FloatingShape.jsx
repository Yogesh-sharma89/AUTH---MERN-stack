import React from 'react'
import { motion } from "framer-motion"

const FloatingShape = ({ color, size, top, left, delay }) => {
    return (
        <motion.div className={`${color} blur-xl opacity-20 rounded-full ${size} absolute `}
        style={{top,left}}
        animate={{
            y:["0%","100%","0%"],
            x:["0%","100%","0%"],
            rotate:[0,360]
        }}

        transition={{
            delay,
            duration:20,
            repeat:Infinity,
            ease:"linear"
        }}

        aria-hidden="true"
        >

        </motion.div>
    )
}

export default FloatingShape

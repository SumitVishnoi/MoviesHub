import React, { use, useEffect } from 'react'
import Slider from '../components/Slider'
import Trends from '../components/Trends'
import Popular from '../components/Popular'
import Movies from '../components/Movies'
import TVShows from '../components/TVShows'
import { trending } from '../../services/api'
import { useDispatch } from 'react-redux'
import { setTrending } from '../../../redux/features/trendingSlice'

const Home = () => {


  return (
    <div className="bg-[#030305] min-h-screen">
        
        <Slider />
        <Trends />
        <Popular />
        <Movies />
        <TVShows />
        
    </div>
  )
}

export default Home
import React from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import Category from './components/Category'
import Courses_list from './components/Courses_list'
import Achievement_list from './components/Achievement_list'
import Specialfeatures from './components/Specialfeatures'
import Successstory from './components/Successstory'
import Addmition from './components/Addmition'
import Fouter from './components/Fouter'

const App = () => {
  return (
    <main>
      <Header />
      <Banner />
      <div className=' relative'>
        <Category />
      </div>
      <Courses_list />
      <Achievement_list />
      <Specialfeatures/>
      <Successstory/>
      <Addmition/>
      <Fouter/>
    </main>
  )
}

export default App





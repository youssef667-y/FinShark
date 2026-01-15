import React, { JSX, SyntheticEvent } from 'react'
import Cards from '../Cards/Cards'
import { CompanySearch } from '../../company';
import { v4 as uuidv4} from "uuid"


interface Props  {
    id : string;
    searchResults: CompanySearch[];
    onPortfolioCreate : (e:SyntheticEvent) =>void;
}

const CardList : React.FC<Props> = ({id,searchResults, onPortfolioCreate}: Props) : JSX.Element => {
  return (
    <>
    {searchResults.length > 0 ?(
        searchResults.map((result)=> {
            return <Cards id = {result.symbol} key={uuidv4()} searchResult={result} onPortfolioCreate={onPortfolioCreate}/>;
        })
        


    ):(
      <p className="mb-3 mt-3 text-xl font-semibold text-center md:text-xl">
      No results!
      </p>
    )
    }
    </>
  )
}

export default CardList
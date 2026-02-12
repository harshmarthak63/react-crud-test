import { useState } from 'react'
import './App.css';
import DataGrid, {
  Column,
  Grouping,
  GroupPanel,
  Pager,
  Paging,
  SearchPanel,
} from 'devextreme-react/data-grid';

function App() {
  const [count, setCount] = useState(0)
  const [tabs, setTabs] = useState([
    {
      id: 1,
      name: "Tab1",
      rows: [{
        Name: '',
        City: '',
        Country: ''
      }]
    },
    {
      id: 2,
      name: "Tab2",
      rows: [{
        Name: '',
        City: '',
        Country: ''
      }]
    },
    {
      id: 3,
      name: "Tab3",
      rows: [{
        Name: '',
        City: '',
        Country: ''
      }]
    },
    {
      id: 4,
      name: "Tab4",
      rows: [{
        Name: '',
        City: '',
        Country: ''
      }]
    },
    {
      id: 5,
      name: "Tab5",
      rows: [{
        Name: '',
        City: '',
        Country: ''
      }]
    },
    {
      id: 6,
      name: "Tab6",
      rows: [{
        Name: '',
        City: '',
        Country: ''
      }]
    },
    {
      id: 7,
      name: "Tab7",
      rows: [{
        Name: '',
        City: '',
        Country: ''
      }]
    }
  ]);

  const [activeTab, setActiveTab] = useState(1);

  const [rowData, setRowData] = useState([

  ]);

  const onTabBtnClick = (e) => {
    console.log(e.currentTarget.innerText + " Clicked");
    var a = e.currentTarget.innerText;
    setActiveTab(Number(a.slice(3)));
  }

  const onsubmitBtnClick = () => {
    const formattedData = tabs.reduce((acc, tab) => {
      acc[`Tab_${tab.id}`] = tab.rows;
      return acc;
    }, {});

    console.log(formattedData);
  };


  const handleAddRow = () => {
    setTabs(prevTabs =>
      prevTabs.map(tab => {
        if (tab.id !== activeTab) return tab;

        return {
          ...tab,
          rows: [
            ...tab.rows,
            {
              Name: '',
              City: '',
              Country: ''
            }
          ]
        };
      })
    );
  };

  const handleInputChange = (tabId, rowIndex, field, value) => {
    setTabs(prevTabs =>
      prevTabs.map(tab => {
        if (tab.id !== tabId) return tab;

        return {
          ...tab,
          rows: tab.rows.map((row, index) =>
            index === rowIndex
              ? { ...row, [field]: value }
              : row
          )
        };
      })
    );
  };

  return (
    <div className="wrapper">
      <div className='toolbar' >
        {tabs.map(item => <button
          key={item.id}
          className='tabBtn'
          onClick={(e) => { onTabBtnClick(e) }}
        > {item.name}</button>)}
      </div>
      <div className='content'>
        {activeTab == 1 && <div className='tabContent'>

          <h4>Tab 1 Content</h4>
          <button onClick={handleAddRow}> Add Row</button>
          <div className='gridCmp'>
            <div className='wrapRowDiv'>
              <div>{"Name"}</div>
              <div>{"City"}</div>
              <div>{"Country"}</div>
            </div>

            {tabs
              .find(tab => tab.name === "Tab1")
              ?.rows.map((row, index) => (

                <div key={index} className='wrapRowDiv'>

                  {["Name", "City", "Country"].map(field => (
                    <input
                      key={field}
                      type="text"
                      value={row[field]}
                      onChange={(e) =>
                        handleInputChange(
                          activeTab,
                          index,
                          field,
                          e.target.value
                        )
                      }
                    />
                  ))}

                </div>
              ))}
          </div>
          <button className='submitBtn' onClick={onsubmitBtnClick}> Submit </button>

        </div>}
        {activeTab == 2 && <div className='tabContent'> <h4>Tab 2 Content</h4>
          <button onClick={handleAddRow} > Add Row</button>
          <div className='gridCmp'>


            <div className='wrapRowDiv'>
              <div>{"Name"}</div>
              <div>{"City"}</div>
              <div>{"Country"}</div>
            </div>

            {tabs
              .find(tab => tab.name === "Tab2")
              ?.rows.map((row, index) => (

                <div key={index} className='wrapRowDiv'>

                  {["Name", "City", "Country"].map(field => (
                    <input
                      key={field}
                      type="text"
                      value={row[field]}
                      onChange={(e) =>
                        handleInputChange(
                          activeTab,
                          index,
                          field,
                          e.target.value
                        )
                      }
                    />
                  ))}

                </div>
              ))}
          </div>
          <button className='submitBtn' onClick={onsubmitBtnClick}> Submit </button></div>}
        {activeTab == 3 && <div className='tabContent'><h4>Tab 3 Content</h4>
          <button onClick={handleAddRow}> Add Row</button>
          <div className='gridCmp'>
            <div className='wrapRowDiv'>
              <div>{"Name"}</div>
              <div>{"City"}</div>
              <div>{"Country"}</div>
            </div>

            {tabs
              .find(tab => tab.name === "Tab3")
              ?.rows.map((row, index) => (

                <div key={index} className='wrapRowDiv'>

                  {["Name", "City", "Country"].map(field => (
                    <input
                      key={field}
                      type="text"
                      value={row[field]}
                      onChange={(e) =>
                        handleInputChange(
                          activeTab,
                          index,
                          field,
                          e.target.value
                        )
                      }
                    />
                  ))}

                </div>
              ))}
          </div>
          <button className='submitBtn' onClick={onsubmitBtnClick}> Submit </button> </div>}
        {activeTab == 4 && <div className='tabContent'><h4>Tab 4 Content</h4>
          <button onClick={handleAddRow}> Add Row</button>
          <div className='gridCmp'>
            <div className='wrapRowDiv'>
              <div>{"Name"}</div>
              <div>{"City"}</div>
              <div>{"Country"}</div>
            </div>

            {tabs
              .find(tab => tab.name === "Tab4")
              ?.rows.map((row, index) => (

                <div key={index} className='wrapRowDiv'>

                  {["Name", "City", "Country"].map(field => (
                    <input
                      key={field}
                      type="text"
                      value={row[field]}
                      onChange={(e) =>
                        handleInputChange(
                          activeTab,
                          index,
                          field,
                          e.target.value
                        )
                      }
                    />
                  ))}

                </div>
              ))}
          </div>
          <button className='submitBtn' onClick={onsubmitBtnClick}> Submit </button> </div>}
        {activeTab == 5 && <div className='tabContent'> <h4>Tab 5 Content</h4>
          <button onClick={handleAddRow}> Add Row</button>
          <div className='gridCmp'>
            <div className='wrapRowDiv'>
              <div>{"Name"}</div>
              <div>{"City"}</div>
              <div>{"Country"}</div>
            </div>

            {tabs
              .find(tab => tab.name === "Tab5")
              ?.rows.map((row, index) => (

                <div key={index} className='wrapRowDiv'>

                  {["Name", "City", "Country"].map(field => (
                    <input
                      key={field}
                      type="text"
                      value={row[field]}
                      onChange={(e) =>
                        handleInputChange(
                          activeTab,
                          index,
                          field,
                          e.target.value
                        )
                      }
                    />
                  ))}

                </div>
              ))}
          </div>
          <button className='submitBtn' onClick={onsubmitBtnClick} > Submit </button></div>}
        {activeTab == 6 && <div className='tabContent'> <h4>Tab 6 Content</h4>
          <button onClick={handleAddRow}> Add Row</button>
          <div className='gridCmp'>
            <div className='wrapRowDiv'>
              <div>{"Name"}</div>
              <div>{"City"}</div>
              <div>{"Country"}</div>
            </div>

            {tabs
              .find(tab => tab.name === "Tab6")
              ?.rows.map((row, index) => (

                <div key={index} className='wrapRowDiv'>

                  {["Name", "City", "Country"].map(field => (
                    <input
                      key={field}
                      type="text"
                      value={row[field]}
                      onChange={(e) =>
                        handleInputChange(
                          activeTab,
                          index,
                          field,
                          e.target.value
                        )
                      }
                    />
                  ))}

                </div>
              ))}
          </div>
          <button className='submitBtn' onClick={onsubmitBtnClick}> Submit </button></div>}
        {activeTab == 7 && <div className='tabContent'> <h4>Tab 7 Content</h4>
          <button onClick={handleAddRow}> Add Row</button>
          <div className='gridCmp'>
            <div className='wrapRowDiv'>
              <div>{"Name"}</div>
              <div>{"City"}</div>
              <div>{"Country"}</div>
            </div>

            {tabs
              .find(tab => tab.name === "Tab7")
              ?.rows.map((row, index) => (

                <div key={index} className='wrapRowDiv'>

                  {["Name", "City", "Country"].map(field => (
                    <input
                      key={field}
                      type="text"
                      value={row[field]}
                      onChange={(e) =>
                        handleInputChange(
                          activeTab,
                          index,
                          field,
                          e.target.value
                        )
                      }
                    />
                  ))}

                </div>
              ))}
          </div>
          <button className='submitBtn' onClick={onsubmitBtnClick}> Submit </button></div>}

      </div>

    </div>

  )
}

export default App

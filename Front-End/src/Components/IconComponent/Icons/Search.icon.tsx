import React from 'react';

interface SearchIconProps {
    className?: string;
}

const SearchIcon: React.FC<SearchIconProps> = ({ className }) => {
    return (
        <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_3_87)">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M14.1993 13.0203C15.2262 11.7367 15.8402 10.1084 15.8402 8.33675C15.8402 4.19273 12.4808 0.833334 8.33675 0.833334C4.19273 0.833334 0.833336 4.19273 0.833336 8.33675C0.833336 12.4807 4.19273 15.8402 8.33675 15.8402C10.1084 15.8402 11.7367 15.2262 13.0203 14.1993L17.7434 18.9225C18.069 19.2481 18.5969 19.2481 18.9225 18.9225C19.2481 18.5969 19.2481 18.069 18.9225 17.7434L14.1993 13.0203ZM8.33675 14.1811C5.109 14.1811 2.49239 11.5645 2.49239 8.33675C2.49239 5.109 5.109 2.49239 8.33675 2.49239C11.5645 2.49239 14.1811 5.109 14.1811 8.33675C14.1811 11.5645 11.5645 14.1811 8.33675 14.1811Z" fill="white" />
            </g>
            <defs>
                <clipPath id="clip0_3_87">
                    <rect width="20" height="20" fill="white" />
                </clipPath>
            </defs>
        </svg>
    );
};

export default SearchIcon;
import * as React from 'react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    const buttonClass = (isActive: boolean) =>
        `w-10 h-10 flex items-center justify-center rounded-full font-semibold text-sm transition-colors duration-200 ${
            isActive
                ? 'bg-[#ff4e4e] text-white'
                : 'bg-[#2a2d36] text-gray-300 hover:bg-[#3c404d]'
        }`;

    const getPaginationItems = () => {
        const items: (number | string)[] = [];
        const siblingCount = 1;
        
        // The total number of pages to display: current, siblings, and first/last page.
        // Let's aim for around 5-7 page items.
        const totalPageNumbersToShow = 5;

        // Simple case: if total pages is less than what we plan to show, just show all pages.
        if (totalPages <= totalPageNumbersToShow + 2) {
            for (let i = 1; i <= totalPages; i++) {
                items.push(i);
            }
            return items;
        }

        const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
        const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

        const shouldShowLeftDots = leftSiblingIndex > 2;
        const shouldShowRightDots = rightSiblingIndex < totalPages - 1;

        // Always show the first page
        items.push(1);

        // Show left ellipsis if needed
        if (shouldShowLeftDots) {
            items.push('...');
        }

        // Show pages around the current page
        for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
            if (i > 1 && i < totalPages) {
                items.push(i);
            }
        }
        
        // Show right ellipsis if needed
        if (shouldShowRightDots) {
            items.push('...');
        }
        
        // Always show the last page
        items.push(totalPages);

        return items;
    }

    const paginationItems = getPaginationItems();

    return (
        <div className="flex justify-center items-center gap-2 mt-8">
            {currentPage > 1 && (
                 <button onClick={() => onPageChange(currentPage - 1)} className={`${buttonClass(false)}`} aria-label="Previous Page">
                    &lsaquo;
                </button>
            )}

            {paginationItems.map((item, index) =>
                typeof item === 'number' ? (
                    <button key={`${item}-${index}`} onClick={() => onPageChange(item)} className={buttonClass(currentPage === item)}>
                        {item}
                    </button>
                ) : (
                    <span key={`dots-${index}`} className="w-10 h-10 flex items-center justify-center text-gray-400">
                        {item}
                    </span>
                )
            )}
            
            {currentPage < totalPages && (
                 <button onClick={() => onPageChange(currentPage + 1)} className={`${buttonClass(false)}`} aria-label="Next Page">
                    &rsaquo;
                </button>
            )}
            {currentPage < totalPages && (
                 <button onClick={() => onPageChange(totalPages)} className={`${buttonClass(false)}`} aria-label="Last Page">
                    &raquo;
                </button>
            )}
        </div>
    );
};

export default Pagination;
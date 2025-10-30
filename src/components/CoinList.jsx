import React from "react";
import CoinCard from "./CoinCard";

const CoinList = ({ coins, sortBy, sortOrder, onSort, onUpdate, onRemove }) => {
  const getSortIcon = (field) => {
    if (sortBy !== field) {
      return (
        <svg
          className="w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
          />
        </svg>
      );
    }

    return sortOrder === "asc" ? (
      <svg
        className="w-4 h-4 text-blue-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
        />
      </svg>
    ) : (
      <svg
        className="w-4 h-4 text-blue-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4"
        />
      </svg>
    );
  };

  return (
    <div className="overflow-hidden">
      {/* Desktop Table Header */}
      <div className="hidden md:block">
        <div className="bg-gray-50 dark:bg-gray-700 px-6 py-3 border-b border-gray-200 dark:border-gray-600">
          <div className="grid grid-cols-12 gap-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            <button
              onClick={() => onSort("name")}
              className="col-span-3 flex items-center space-x-1 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            >
              <span>Asset</span>
              {getSortIcon("name")}
            </button>
            <button
              onClick={() => onSort("current_price")}
              className="col-span-2 flex items-center space-x-1 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            >
              <span>Price</span>
              {getSortIcon("current_price")}
            </button>
            <button
              onClick={() => onSort("changePercent24h")}
              className="col-span-2 flex items-center space-x-1 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            >
              <span>24h %</span>
              {getSortIcon("changePercent24h")}
            </button>
            <button
              onClick={() => onSort("amount")}
              className="col-span-2 flex items-center space-x-1 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            >
              <span>Holdings</span>
              {getSortIcon("amount")}
            </button>
            <button
              onClick={() => onSort("value")}
              className="col-span-2 flex items-center space-x-1 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            >
              <span>Value</span>
              {getSortIcon("value")}
            </button>
            <div className="col-span-1"></div>
          </div>
        </div>
      </div>

      {/* Coin Cards */}
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {coins.map((coin) => (
          <CoinCard
            key={coin.coinId}
            coin={coin}
            onUpdate={onUpdate}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  );
};

export default CoinList;

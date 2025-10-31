import React from 'react'
import Header from '../Header'
import { LuRefreshCw } from "react-icons/lu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MdLocationOn } from "react-icons/md";
import { PiNoteFill } from "react-icons/pi";

export default function Overview({ toggleSidebar }) {
  return (
    <div className='w-full bg-gray-100 min-h-screen'>
        <div>
            <Header toggleSidebar={toggleSidebar} />
        </div>
        <div className="px-3 md:px-4 lg:px-6 py-4 md:py-6">
            <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
                <div className="w-full lg:w-1/2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                        <div>
                            <div className="text-sm md:text-base font-medium">Sales</div>
                            <div className="bg-white rounded p-4 mt-2 min-h-[100px] flex justify-between text-gray-400">
                                <div className='grid gap-3 md:gap-4'>
                                    <div>
                                        <p className='font-bold text-sm md:text-base'>$91,656</p>
                                        <p className="text-xs md:text-sm text-gray-600">Marketing</p>
                                    </div>
                                    <div>
                                        <p className='font-bold text-sm md:text-base'>$39,421</p>
                                        <p className="text-xs md:text-sm text-gray-600">Sales</p>
                                    </div>
                                </div>
                                <div className="text-gray-400">Chart</div>
                            </div>
                        </div>
                        <div>
                            <div className="text-sm md:text-base font-medium">Profit</div>
                            <div className="bg-white rounded p-4 mt-2 min-h-[100px] flex justify-between text-gray-400">
                                <div className='grid gap-3 md:gap-4'>
                                    <div>
                                        <p className='font-bold text-sm md:text-base'>$91,656</p>
                                        <p className="text-xs md:text-sm text-gray-600">Marketing</p>
                                    </div>
                                    <div>
                                        <p className='font-bold text-sm md:text-base'>$39,421</p>
                                        <p className="text-xs md:text-sm text-gray-600">Sales</p>
                                    </div>
                                </div>
                                <div className="text-gray-400">Chart</div>
                            </div>
                        </div>
                        <div>
                            <div className="text-sm md:text-base font-medium">Cost Breakdown</div>
                            <div className="bg-white rounded p-4 mt-2 flex justify-between min-h-[100px]">
                                <div className='grid gap-3 md:gap-4'>
                                    <div>
                                        <p className='font-bold text-sm md:text-base'>$91,656</p>
                                        <p className="text-xs md:text-sm text-gray-600">Marketing</p>
                                    </div>
                                    <div>
                                        <p className='font-bold text-sm md:text-base'>$39,421</p>
                                        <p className="text-xs md:text-sm text-gray-600">Sales</p>
                                    </div>
                                </div>
                                <div className="text-gray-400">Chart</div>
                            </div>
                        </div>
                        <div>
                            <div className="text-sm md:text-base font-medium">Up/Cross sales</div>
                            <div className="bg-white rounded p-4 mt-2 min-h-[100px] flex justify-between text-gray-400">
                                <div className='grid gap-3 md:gap-4'>
                                    <div>
                                        <p className='font-bold text-sm md:text-base'>$91,656</p>
                                        <p className="text-xs md:text-sm text-gray-600">Marketing</p>
                                    </div>
                                    <div>
                                        <p className='font-bold text-sm md:text-base'>$39,421</p>
                                        <p className="text-xs md:text-sm text-gray-600">Sales</p>
                                    </div>
                                </div>
                                <div className="text-gray-400">Chart</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-1/2">
                    <div className="flex justify-between items-center">
                        <div className='font-bold text-sm md:text-base'>Recent Order</div>
                        <select className='text-xs md:text-[12px] border rounded px-2 py-1'>
                            <option value="1month">Last 1 month</option>
                        </select>
                    </div>
                    <div className="bg-white rounded mt-2 p-3 md:p-4 overflow-hidden">
                        <div className="flex justify-between items-center mb-3 md:mb-4">
                            <div className='font-bold text-sm md:text-base'>Customer Order</div>
                            <div className='bg-green-100 text-green-600 p-1 rounded cursor-pointer hover:bg-green-200 transition-colors'>
                              <LuRefreshCw />
                            </div>
                        </div>
                        <div className="overflow-x-auto -mx-3 md:-mx-4 px-3 md:px-4">
                          <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="min-w-[120px]">Profile</TableHead>
                                    <TableHead className="min-w-[100px]">Address</TableHead>
                                    <TableHead className="min-w-[100px]">Date</TableHead>
                                    <TableHead className="min-w-[100px]">Status</TableHead>
                                    <TableHead className="min-w-[80px]">Price</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell className="text-left">
                                        <div className="flex items-center gap-2">
                                            <Avatar>
                                                <AvatarImage src="https://github.com/shadcn.png" />                                            
                                            </Avatar>
                                            <span>Madson</span>
                                        </div>                                        
                                    </TableCell>
                                    <TableCell className="text-left">
                                        <div className="flex items-center gap-1">
                                            <div className='text-red-600 text-8'><MdLocationOn className='text-[20px]'/></div>
                                            <span>London</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-left">26/08/2021</TableCell>
                                    <TableCell className="text-left">
                                        <div className="flex items-center">
                                            <div className='text-yellow-500 text-8'><PiNoteFill className='text-[20px]'/></div>
                                            <span>Delivered</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-left">$29.55</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="text-left">
                                        <div className="flex items-center gap-2">
                                            <Avatar>
                                                <AvatarImage src="https://github.com/shadcn.png" />                                            
                                            </Avatar>
                                            <span>Lubin</span>
                                        </div>                                        
                                    </TableCell>
                                    <TableCell className="text-left">
                                        <div className="flex items-center gap-1">
                                            <div className='text-red-600 text-8'><MdLocationOn className='text-[20px]'/></div>
                                            <span>Unknown</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-left">20/09/2021</TableCell>
                                    <TableCell className="text-left">
                                        <div className="flex items-center">
                                            <div className='text-green-500 text-8'><PiNoteFill className='text-[20px]'/></div>
                                            <span>Processed</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-left">$102.85</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="text-left">
                                        <div className="flex items-center gap-2">
                                            <Avatar>
                                                <AvatarImage src="https://github.com/shadcn.png" />                                            
                                            </Avatar>
                                            <span>Madson</span>
                                        </div>                                        
                                    </TableCell>
                                    <TableCell className="text-left">
                                        <div className="flex items-center gap-1">
                                            <div className='text-red-600 text-8'><MdLocationOn className='text-[20px]'/></div>
                                            <span>London</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-left">26/08/2021</TableCell>
                                    <TableCell className="text-left">
                                        <div className="flex items-center">
                                            <div className='text-yellow-500 text-8'><PiNoteFill className='text-[20px]'/></div>
                                            <span>Delivered</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-left">$29.55</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="text-left">
                                        <div className="flex items-center gap-2">
                                            <Avatar>
                                                <AvatarImage src="https://github.com/shadcn.png" />                                            
                                            </Avatar>
                                            <span>Madson</span>
                                        </div>                                        
                                    </TableCell>
                                    <TableCell className="text-left">
                                        <div className="flex items-center gap-1">
                                            <div className='text-red-600 text-8'><MdLocationOn className='text-[20px]'/></div>
                                            <span>London</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-left">26/08/2021</TableCell>
                                    <TableCell className="text-left">
                                        <div className="flex items-center">
                                            <div className='text-yellow-500 text-8'><PiNoteFill className='text-[20px]'/></div>
                                            <span>Delivered</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-left">$29.55</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className="text-left">
                                        <div className="flex items-center gap-2">
                                            <Avatar>
                                                <AvatarImage src="https://github.com/shadcn.png" />                                            
                                            </Avatar>
                                            <span>Madson</span>
                                        </div>                                        
                                    </TableCell>
                                    <TableCell className="text-left">
                                        <div className="flex items-center gap-1">
                                            <div className='text-red-600 text-8'><MdLocationOn className='text-[20px]'/></div>
                                            <span>Unknown</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-left">26/08/2021</TableCell>
                                    <TableCell className="text-left">
                                        <div className="flex items-center">
                                            <div className='text-yellow-500 text-8'><PiNoteFill className='text-[20px]'/></div>
                                            <span>Delivered</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-left">$29.55</TableCell>
                                </TableRow>
                                
                            </TableBody>
                          </Table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

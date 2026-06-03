import moment from 'moment';

export function dateFormat(date){
    if(!date){
        return '';
    }
    return moment(date).format('DD/MM/YYYY')
}

export function dateFormatUTC(date){
    if(!date){
        return '';
    }
    return moment(date).format('YYYY-MM-DD')
}

export function haversineDistance(coord1, coord2) {
    const R = 6371; // Radius of Earth in kilometers
    const lat1 = (coord1.lat * Math.PI) / 180;
    const lat2 = (coord2.lat * Math.PI) / 180;
    const deltaLat = ((coord2.lat - coord1.lat) * Math.PI) / 180;
    const deltaLng = ((coord2.lng - coord1.lng) * Math.PI) / 180;
  
    const a =
      Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
      Math.cos(lat1) *
        Math.cos(lat2) *
        Math.sin(deltaLng / 2) *
        Math.sin(deltaLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
    return R * c;
  }  

export const truncateString = (input, length) => input!=null && input.length > length ? `${input.substring(0, length)}...` : input;
const course = [
  [
    "A running total summarizes everything seen so far. Start at zero and update once per item. For [3, -1, 4], the running totals are 3, 2, 6.",
    [
      "Signal total",
      "Return the sum of all readings. An empty log totals zero.",
      "Initialize total to 0. Add a[i] inside the loop, then return total after the loop.",
      "var s=0; for(var i=0;i<a.length;i++)s+=a[i]; return s;",
    ],
    [
      "High water",
      "Return the largest running total, counting the initial zero.",
      "After each addition, compare the total to your best so far.",
      "var s=0,b=0;for(var i=0;i<a.length;i++){s+=a[i];b=Math.max(s,b)}return b;",
    ],
    [
      "Balanced station",
      "Return the first zero-based index where the sum strictly to its left equals the sum strictly to its right. Return -1 if absent.",
      "Start with the full sum on the right. Remove the current item before comparing.",
      "var l=0,r=0,i;for(i=0;i<a.length;i++)r+=a[i];for(i=0;i<a.length;i++){r-=a[i];if(l===r)return i;l+=a[i]}return -1;",
    ],
  ],
  [
    "Ordering puts equal values together and makes rank visible. In JavaScript, use a numeric comparator. Sorting [12, 3, 3] numerically gives [3, 3, 12].",
    [
      "Middle ticket",
      "Return the lower median after sorting. For even lengths choose the smaller middle item.",
      "Sort with a.sort(function(x,y){return x-y}) and use floor((length-1)/2).",
      "a.sort(function(x,y){return x-y});return a[Math.floor((a.length-1)/2)];",
    ],
    [
      "Closest finish",
      "Find the smallest absolute difference between two different positions. Return -1 for fewer than two items.",
      "Only neighboring values in sorted order can give a smaller gap.",
      "if(a.length<2)return -1;a.sort(function(x,y){return x-y});var b=Infinity;for(var i=1;i<a.length;i++)b=Math.min(b,a[i]-a[i-1]);return b;",
    ],
    [
      "Level the field",
      "Each move changes one number by one. Return the minimum moves needed to make every value equal.",
      "Moving toward the median balances increases and decreases. Add the distances to it.",
      "a.sort(function(x,y){return x-y});var m=a[Math.floor(a.length/2)],s=0;for(var i=0;i<a.length;i++)s+=Math.abs(a[i]-m);return s;",
    ],
  ],
  [
    "Binary search works when the answer switches from false to true only once. Keep a half-open interval [lo, hi). If the midpoint qualifies, keep it as a candidate by moving hi to mid.",
    [
      "Entry gate",
      "In sorted a, return the first index with value at least k, or a.length if none.",
      "Use lo = 0 and hi = a.length. If a[mid] is too small, set lo = mid + 1.",
      "var l=0,h=a.length;while(l<h){var m=Math.floor((l+h)/2);if(a[m]<k)l=m+1;else h=m}return l;",
    ],
    [
      "Ticket block",
      "Count how many times k occurs in sorted a.",
      "Subtract the first index at least k from the first index greater than k.",
      "function pos(v){var l=0,h=a.length;while(l<h){var m=Math.floor((l+h)/2);if(a[m]<v)l=m+1;else h=m}return l}return pos(k+1)-pos(k);",
    ],
    [
      "First square",
      "Return the smallest nonnegative integer whose square is at least k. Ignore a.",
      "Search the integer interval from 0 through k. Test mid times mid.",
      "var l=0,h=k;while(l<h){var m=Math.floor((l+h)/2);if(m*m<k)l=m+1;else h=m}return l;",
    ],
  ],
  [
    "In sorted data, moving the left pointer forward increases a pair sum or keeps it equal. Moving the right pointer back can only decrease it or keep it equal.",
    [
      "Exact pair",
      "Return 1 if two distinct positions in sorted a sum to k. Otherwise return 0.",
      "Start at opposite ends. Move left forward for a small sum and right backward for a large sum.",
      "var l=0,r=a.length-1;while(l<r){var s=a[l]+a[r];if(s===k)return 1;if(s<k)l++;else r--}return 0;",
    ],
    [
      "Room to spare",
      "Count index pairs i < j with sum at most k in sorted a.",
      "When the end pair fits, every partner between the pointers fits the left item. Add right minus left.",
      "var l=0,r=a.length-1,s=0;while(l<r){if(a[l]+a[r]<=k){s+=r-l;l++}else r--}return s;",
    ],
    [
      "Closest crew",
      "Return the minimum absolute difference between k and a sum of three distinct positions in sorted a. Return -1 if too short.",
      "Fix one index and scan the remaining suffix with two pointers.",
      "if(a.length<3)return -1;var b=Infinity;for(var i=0;i<a.length-2;i++){var l=i+1,r=a.length-1;while(l<r){var s=a[i]+a[l]+a[r];b=Math.min(b,Math.abs(k-s));if(s<k)l++;else r--}}return b;",
    ],
  ],
  [
    "Dynamic programming saves a smaller answer to build a larger one. Decide what the last choice was, then combine the earlier answers. Always define the empty case.",
    [
      "Stair routes",
      "Return the number of ways to climb k steps using jumps of 1 or 2. There is one empty route. Ignore a.",
      "The last jump was 1 or 2. Start with ways(0) = ways(1) = 1.",
      "var x=1,y=1;for(var i=2;i<=k;i++){var z=x+y;x=y;y=z}return y;",
    ],
    [
      "Quiet harvest",
      "Return the maximum sum of nonadjacent entries. Choosing nothing is allowed.",
      "Compare skipping the current entry with taking it plus the best total two steps ago.",
      "var x=0,y=0;for(var i=0;i<a.length;i++){var z=Math.max(y,x+a[i]);x=y;y=z}return y;",
    ],
    [
      "Rising trail",
      "Return the length of the longest strictly increasing subsequence. You may skip items.",
      "Store the longest length ending at each position. Look back at all smaller values.",
      "var d=[],b=0;for(var i=0;i<a.length;i++){d[i]=1;for(var j=0;j<i;j++)if(a[j]<a[i])d[i]=Math.max(d[i],d[j]+1);b=Math.max(b,d[i])}return b;",
    ],
  ],
  [
    "A directed edge [u,v,w] leaves u and enters v. Build outgoing lists or count incoming links. Direction matters even when weights are ignored.",
    [
      "Dispatch desk",
      "Count edges leaving vertex 0.",
      "Inspect the first field of each edge.",
      "var n=0;for(var i=0;i<a.length;i++)if(a[i][0]===0)n++;return n;",
    ],
    [
      "Silent stops",
      "Count vertices with no outgoing edges, including isolated vertices.",
      "Mark each source vertex once, then count unmarked vertices.",
      "var seen=[],n=k;for(var i=0;i<a.length;i++){var u=a[i][0];if(!seen[u]){seen[u]=1;n--}}return n;",
    ],
    [
      "Relay hub",
      "Return the smallest vertex with the largest combined incoming and outgoing edge count.",
      "Add one to both endpoints per edge. Update your winner only for a strictly larger count.",
      "var d=[],i,b=0;for(i=0;i<k;i++)d[i]=0;for(i=0;i<a.length;i++){d[a[i][0]]++;d[a[i][1]]++}for(i=1;i<k;i++)if(d[i]>d[b])b=i;return b;",
    ],
  ],
  [
    "Breadth-first search uses a queue to visit vertices by hop count. Mark a vertex when adding it to the queue to avoid repeated visits in cycles. Ignore weights here.",
    [
      "Broadcast",
      "Count vertices reachable from 0, including 0.",
      "Begin with queue [0]. Follow outgoing edges from each queued vertex.",
      "var q=[0],seen=[1];for(var i=0;i<q.length;i++)for(var j=0;j<a.length;j++){var v=a[j][1];if(a[j][0]===q[i]&&!seen[v]){seen[v]=1;q.push(v)}}return q.length;",
    ],
    [
      "Fewest hops",
      "Return the minimum edges from 0 to k-1, or -1 if unreachable.",
      "Record a neighbor’s distance as the current vertex’s distance plus one on first discovery.",
      "var q=[0],d=[0];for(var i=0;i<q.length;i++)for(var j=0;j<a.length;j++){var v=a[j][1];if(a[j][0]===q[i]&&d[v]===undefined){d[v]=d[q[i]]+1;q.push(v)}}return d[k-1]===undefined?-1:d[k-1];",
    ],
    [
      "Safe exits",
      "Count vertices from which vertex k-1 can be reached, including itself.",
      "Reverse every edge and traverse from the destination.",
      "var q=[k-1],s=[];s[k-1]=1;for(var i=0;i<q.length;i++)for(var j=0;j<a.length;j++){var u=a[j][0];if(a[j][1]===q[i]&&!s[u]){s[u]=1;q.push(u)}}return q.length;",
    ],
  ],
  [
    "For weighted paths, keep the lowest known cost per vertex. Relaxing [u,v,w] means replacing cost[v] with cost[u] + w if that is cheaper. With positive weights, k−1 full passes suffice.",
    [
      "Direct ferry",
      "Return the cheapest direct edge from 0 to k-1, or -1 if none.",
      "Filter edges by both endpoints before comparing their weights.",
      "var b=Infinity;for(var i=0;i<a.length;i++)if(a[i][0]===0&&a[i][1]===k-1)b=Math.min(b,a[i][2]);return b===Infinity?-1:b;",
    ],
    [
      "Budget route",
      "Return the cheapest path cost from 0 to k-1, or -1 if unreachable.",
      "Set distance 0 to zero, all others to Infinity. Relax all edges k−1 times.",
      "var d=[0],i;for(i=1;i<k;i++)d[i]=Infinity;for(i=1;i<k;i++)for(var j=0;j<a.length;j++){var e=a[j];d[e[1]]=Math.min(d[e[1]],d[e[0]]+e[2])}return d[k-1]===Infinity?-1:d[k-1];",
    ],
    [
      "Last delivery",
      "Return the largest shortest-path cost from 0 to any vertex. Return -1 if any vertex is unreachable.",
      "Compute all shortest paths, then check for Infinity before returning the maximum.",
      "var d=[0],i;for(i=1;i<k;i++)d[i]=Infinity;for(i=1;i<k;i++)for(var j=0;j<a.length;j++){var e=a[j];d[e[1]]=Math.min(d[e[1]],d[e[0]]+e[2])}var b=Math.max.apply(null,d);return b===Infinity?-1:b;",
    ],
  ],
];
function cases(t, d) {
  let list =
    t >= 5
      ? [
          [
            [
              [0, 1, 2],
              [1, 2, 3],
              [0, 2, 9],
            ],
            3,
          ],
          [[], 2],
          [
            [
              [1, 0, 1],
              [2, 1, 3],
            ],
            3,
          ],
          [
            [
              [0, 1, 5],
              [1, 0, 4],
              [2, 3, 2],
            ],
            4,
          ],
          [
            [
              [0, 3, 7],
              [0, 3, 1],
              [1, 2, 6],
            ],
            4,
          ],
          [
            [
              [2, 3, 1],
              [1, 2, 2],
              [0, 1, 3],
              [0, 3, 9],
              [3, 0, 1],
            ],
            4,
          ],
          [
            [
              [0, 1, 4],
              [0, 2, 2],
              [2, 1, 1],
              [1, 3, 5],
              [2, 3, 12],
            ],
            4,
          ],
          [
            [
              [0, 1, 3],
              [1, 2, 4],
              [0, 3, 2],
              [2, 4, 1],
              [4, 3, 1],
            ],
            5,
          ],
        ]
      : [
          [[3, 1, 4, 1, 5], 5],
          [[2, 2, 2], 4],
          [[-4, -2, -3], 0],
          [[7], 1],
          [[12, 3, 2, 3], 9],
          [[0, 1, 0], 2],
          [[1, 2, 3, 4, 6], 6],
          [[-2, 8, -2, 3, 4, 1], 12],
          [[0, 0], 0],
          [[2, 4, 4, 6], 4],
          [[6, 1, 1, 6], 7],
        ];
  if (t < 5 && t !== 1) list.push([[], 3]);
  if (t === 2 || t === 3) list.forEach(([a]) => a.sort((x, y) => x - y));
  return list;
}

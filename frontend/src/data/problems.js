// export const PROBLEMS = {
//   "two-sum": {
//     id: "two-sum",
//     title: "Two Sum",
//     difficulty: "Easy",
//     category: "Array • Hash Table",
//     description: {
//       text: "Given an array of integers nums and an integer target, return indices of the two numbers in the array such that they add up to target.",
//       notes: [
//         "You may assume that each input would have exactly one solution, and you may not use the same element twice.",
//         "You can return the answer in any order.",
//       ],
//     },
//     examples: [
//       {
//         input: "nums = [2,7,11,15], target = 9",
//         output: "[0,1]",
//         explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
//       },
//       {
//         input: "nums = [3,2,4], target = 6",
//         output: "[1,2]",
//       },
//       {
//         input: "nums = [3,3], target = 6",
//         output: "[0,1]",
//       },
//     ],
//     constraints: [
//       "2 ≤ nums.length ≤ 10⁴",
//       "-10⁹ ≤ nums[i] ≤ 10⁹",
//       "-10⁹ ≤ target ≤ 10⁹",
//       "Only one valid answer exists",
//     ],
//     starterCode: {
//       javascript: `function twoSum(nums, target) {
//   // Write your solution here
  
// }

// // Test cases
// console.log(twoSum([2, 7, 11, 15], 9)); // Expected: [0, 1]
// console.log(twoSum([3, 2, 4], 6)); // Expected: [1, 2]
// console.log(twoSum([3, 3], 6)); // Expected: [0, 1]`,
//       python: `def twoSum(nums, target):
//     # Write your solution here
//     pass

// # Test cases
// print(twoSum([2, 7, 11, 15], 9))  # Expected: [0, 1]
// print(twoSum([3, 2, 4], 6))  # Expected: [1, 2]
// print(twoSum([3, 3], 6))  # Expected: [0, 1]`,
//       java: `import java.util.*;

// class Solution {
//     public static int[] twoSum(int[] nums, int target) {
//         // Write your solution here
        
//         return new int[0];
//     }
    
//     public static void main(String[] args) {
//         System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9))); // Expected: [0, 1]
//         System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6))); // Expected: [1, 2]
//         System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6))); // Expected: [0, 1]
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "[0,1]\n[1,2]\n[0,1]",
//       python: "[0, 1]\n[1, 2]\n[0, 1]",
//       java: "[0, 1]\n[1, 2]\n[0, 1]",
//     },
//   },

//   "reverse-string": {
//     id: "reverse-string",
//     title: "Reverse String",
//     difficulty: "Easy",
//     category: "String • Two Pointers",
//     description: {
//       text: "Write a function that reverses a string. The input string is given as an array of characters s.",
//       notes: ["You must do this by modifying the input array in-place with O(1) extra memory."],
//     },
//     examples: [
//       {
//         input: 's = ["h","e","l","l","o"]',
//         output: '["o","l","l","e","h"]',
//       },
//       {
//         input: 's = ["H","a","n","n","a","h"]',
//         output: '["h","a","n","n","a","H"]',
//       },
//     ],
//     constraints: ["1 ≤ s.length ≤ 10⁵", "s[i] is a printable ascii character"],
//     starterCode: {
//       javascript: `function reverseString(s) {
//   // Write your solution here
  
// }

// // Test cases
// let test1 = ["h","e","l","l","o"];
// reverseString(test1);
// console.log(test1); // Expected: ["o","l","l","e","h"]

// let test2 = ["H","a","n","n","a","h"];
// reverseString(test2);
// console.log(test2); // Expected: ["h","a","n","n","a","H"]`,
//       python: `def reverseString(s):
//     # Write your solution here
//     pass

// # Test cases
// test1 = ["h","e","l","l","o"]
// reverseString(test1)
// print(test1)  # Expected: ["o","l","l","e","h"]

// test2 = ["H","a","n","n","a","h"]
// reverseString(test2)
// print(test2)  # Expected: ["h","a","n","n","a","H"]`,
//       java: `import java.util.*;

// class Solution {
//     public static void reverseString(char[] s) {
//         // Write your solution here
        
//     }
    
//     public static void main(String[] args) {
//         char[] test1 = {'h','e','l','l','o'};
//         reverseString(test1);
//         System.out.println(Arrays.toString(test1)); // Expected: [o, l, l, e, h]
        
//         char[] test2 = {'H','a','n','n','a','h'};
//         reverseString(test2);
//         System.out.println(Arrays.toString(test2)); // Expected: [h, a, n, n, a, H]
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: '["o","l","l","e","h"]\n["h","a","n","n","a","H"]',
//       python: "['o', 'l', 'l', 'e', 'h']\n['h', 'a', 'n', 'n', 'a', 'H']",
//       java: "[o, l, l, e, h]\n[h, a, n, n, a, H]",
//     },
//   },

//   "valid-palindrome": {
//     id: "valid-palindrome",
//     title: "Valid Palindrome",
//     difficulty: "Easy",
//     category: "String • Two Pointers",
//     description: {
//       text: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.",
//       notes: ["Given a string s, return true if it is a palindrome, or false otherwise."],
//     },
//     examples: [
//       {
//         input: 's = "A man, a plan, a canal: Panama"',
//         output: "true",
//         explanation: '"amanaplanacanalpanama" is a palindrome.',
//       },
//       {
//         input: 's = "race a car"',
//         output: "false",
//         explanation: '"raceacar" is not a palindrome.',
//       },
//       {
//         input: 's = " "',
//         output: "true",
//         explanation:
//           's is an empty string "" after removing non-alphanumeric characters. Since an empty string reads the same forward and backward, it is a palindrome.',
//       },
//     ],
//     constraints: ["1 ≤ s.length ≤ 2 * 10⁵", "s consists only of printable ASCII characters"],
//     starterCode: {
//       javascript: `function isPalindrome(s) {
//   // Write your solution here
  
// }

// // Test cases
// console.log(isPalindrome("A man, a plan, a canal: Panama")); // Expected: true
// console.log(isPalindrome("race a car")); // Expected: false
// console.log(isPalindrome(" ")); // Expected: true`,
//       python: `def isPalindrome(s):
//     # Write your solution here
//     pass

// # Test cases
// print(isPalindrome("A man, a plan, a canal: Panama"))  # Expected: True
// print(isPalindrome("race a car"))  # Expected: False
// print(isPalindrome(" "))  # Expected: True`,
//       java: `class Solution {
//     public static boolean isPalindrome(String s) {
//         // Write your solution here
        
//         return false;
//     }
    
//     public static void main(String[] args) {
//         System.out.println(isPalindrome("A man, a plan, a canal: Panama")); // Expected: true
//         System.out.println(isPalindrome("race a car")); // Expected: false
//         System.out.println(isPalindrome(" ")); // Expected: true
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "true\nfalse\ntrue",
//       python: "True\nFalse\nTrue",
//       java: "true\nfalse\ntrue",
//     },
//   },

//   "maximum-subarray": {
//     id: "maximum-subarray",
//     title: "Maximum Subarray",
//     difficulty: "Medium",
//     category: "Array • Dynamic Programming",
//     description: {
//       text: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
//       notes: [],
//     },
//     examples: [
//       {
//         input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
//         output: "6",
//         explanation: "The subarray [4,-1,2,1] has the largest sum 6.",
//       },
//       {
//         input: "nums = [1]",
//         output: "1",
//         explanation: "The subarray [1] has the largest sum 1.",
//       },
//       {
//         input: "nums = [5,4,-1,7,8]",
//         output: "23",
//         explanation: "The subarray [5,4,-1,7,8] has the largest sum 23.",
//       },
//     ],
//     constraints: ["1 ≤ nums.length ≤ 10⁵", "-10⁴ ≤ nums[i] ≤ 10⁴"],
//     starterCode: {
//       javascript: `function maxSubArray(nums) {
//   // Write your solution here
  
// }

// // Test cases
// console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4])); // Expected: 6
// console.log(maxSubArray([1])); // Expected: 1
// console.log(maxSubArray([5,4,-1,7,8])); // Expected: 23`,
//       python: `def maxSubArray(nums):
//     # Write your solution here
//     pass

// # Test cases
// print(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]))  # Expected: 6
// print(maxSubArray([1]))  # Expected: 1
// print(maxSubArray([5,4,-1,7,8]))  # Expected: 23`,
//       java: `class Solution {
//     public static int maxSubArray(int[] nums) {
//         // Write your solution here
        
//         return 0;
//     }
    
//     public static void main(String[] args) {
//         System.out.println(maxSubArray(new int[]{-2,1,-3,4,-1,2,1,-5,4})); // Expected: 6
//         System.out.println(maxSubArray(new int[]{1})); // Expected: 1
//         System.out.println(maxSubArray(new int[]{5,4,-1,7,8})); // Expected: 23
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "6\n1\n23",
//       python: "6\n1\n23",
//       java: "6\n1\n23",
//     },
//   },

//   "container-with-most-water": {
//     id: "container-with-most-water",
//     title: "Container With Most Water",
//     difficulty: "Medium",
//     category: "Array • Two Pointers",
//     description: {
//       text: "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).",
//       notes: [
//         "Find two lines that together with the x-axis form a container, such that the container contains the most water.",
//         "Return the maximum amount of water a container can store.",
//         "Notice that you may not slant the container.",
//       ],
//     },
//     examples: [
//       {
//         input: "height = [1,8,6,2,5,4,8,3,7]",
//         output: "49",
//         explanation:
//           "The vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of water the container can contain is 49.",
//       },
//       {
//         input: "height = [1,1]",
//         output: "1",
//       },
//     ],
//     constraints: ["n == height.length", "2 ≤ n ≤ 10⁵", "0 ≤ height[i] ≤ 10⁴"],
//     starterCode: {
//       javascript: `function maxArea(height) {
//   // Write your solution here
  
// }

// // Test cases
// console.log(maxArea([1,8,6,2,5,4,8,3,7])); // Expected: 49
// console.log(maxArea([1,1])); // Expected: 1`,
//       python: `def maxArea(height):
//     # Write your solution here
//     pass

// # Test cases
// print(maxArea([1,8,6,2,5,4,8,3,7]))  # Expected: 49
// print(maxArea([1,1]))  # Expected: 1`,
//       java: `class Solution {
//     public static int maxArea(int[] height) {
//         // Write your solution here
        
//         return 0;
//     }
    
//     public static void main(String[] args) {
//         System.out.println(maxArea(new int[]{1,8,6,2,5,4,8,3,7})); // Expected: 49
//         System.out.println(maxArea(new int[]{1,1})); // Expected: 1
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "49\n1",
//       python: "49\n1",
//       java: "49\n1",
//     },
//   },
// };

// export const LANGUAGE_CONFIG = {
//   javascript: {
//     name: "JavaScript",
//     icon: "/javascript.png",
//     monacoLang: "javascript",
//   },
//   python: {
//     name: "Python",
//     icon: "/python.png",
//     monacoLang: "python",
//   },
//   java: {
//     name: "Java",
//     icon: "/java.png",
//     monacoLang: "java",
//   },
// };






























//  !! new problem phase
// export const PROBLEMS = {
//   // ===== EASY PROBLEMS =====
//   "two-sum": {
//     id: "two-sum",
//     title: "Two Sum",
//     difficulty: "Easy",
//     category: "Array • Hash Table",
//     description: {
//       text: "Given an array of integers nums and an integer target, return indices of the two numbers in the array such that they add up to target.",
//       notes: [
//         "You may assume that each input would have exactly one solution, and you may not use the same element twice.",
//         "You can return the answer in any order.",
//       ],
//     },
//     examples: [
//       {
//         input: "nums = [2,7,11,15], target = 9",
//         output: "[0,1]",
//         explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
//       },
//       {
//         input: "nums = [3,2,4], target = 6",
//         output: "[1,2]",
//       },
//       {
//         input: "nums = [3,3], target = 6",
//         output: "[0,1]",
//       },
//     ],
//     constraints: [
//       "2 ≤ nums.length ≤ 10⁴",
//       "-10⁹ ≤ nums[i] ≤ 10⁹",
//       "-10⁹ ≤ target ≤ 10⁹",
//       "Only one valid answer exists",
//     ],
//     starterCode: {
//       javascript: `function twoSum(nums, target) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(twoSum([2, 7, 11, 15], 9)); // Expected: [0, 1]
// console.log(twoSum([3, 2, 4], 6)); // Expected: [1, 2]
// console.log(twoSum([3, 3], 6)); // Expected: [0, 1]`,
//       python: `def twoSum(nums, target):
//     # Write your solution here
//     pass
// # Test cases
// print(twoSum([2, 7, 11, 15], 9))  # Expected: [0, 1]
// print(twoSum([3, 2, 4], 6))  # Expected: [1, 2]
// print(twoSum([3, 3], 6))  # Expected: [0, 1]`,
//       java: `import java.util.*;
// class Solution {
//     public static int[] twoSum(int[] nums, int target) {
//         // Write your solution here
        
//         return new int[0];
//     }
    
//     public static void main(String[] args) {
//         System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9))); // Expected: [0, 1]
//         System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6))); // Expected: [1, 2]
//         System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6))); // Expected: [0, 1]
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "[0,1]\n[1,2]\n[0,1]",
//       python: "[0, 1]\n[1, 2]\n[0, 1]",
//       java: "[0, 1]\n[1, 2]\n[0, 1]",
//     },
//   },

//   "reverse-linked-list": {
//     id: "reverse-linked-list",
//     title: "Reverse Linked List",
//     difficulty: "Easy",
//     category: "Linked List • Recursion",
//     description: {
//       text: "Given the head of a singly linked list, reverse the list, and return the reversed list.",
//       notes: [],
//     },
//     examples: [
//       {
//         input: "head = [1,2,3,4,5]",
//         output: "[5,4,3,2,1]",
//       },
//       {
//         input: "head = [1,2]",
//         output: "[2,1]",
//       },
//       {
//         input: "head = []",
//         output: "[]",
//       },
//     ],
//     constraints: [
//       "The number of nodes in the list is in the range [0, 3000]",
//       "-3000 ≤ Node.val ≤ 3000",
//     ],
//     starterCode: {
//       javascript: `class ListNode {
//   constructor(val, next = null) {
//     this.val = val;
//     this.next = next;
//   }
// }

// function reverseList(head) {
//   // Write your solution here
  
// }

// // Helper functions
// function createList(arr) {
//   if (!arr.length) return null;
//   let head = new ListNode(arr[0]);
//   let current = head;
//   for (let i = 1; i < arr.length; i++) {
//     current.next = new ListNode(arr[i]);
//     current = current.next;
//   }
//   return head;
// }

// function listToArray(head) {
//   let arr = [];
//   while (head) {
//     arr.push(head.val);
//     head = head.next;
//   }
//   return arr;
// }

// // Test cases
// console.log(listToArray(reverseList(createList([1,2,3,4,5])))); // Expected: [5,4,3,2,1]
// console.log(listToArray(reverseList(createList([1,2])))); // Expected: [2,1]
// console.log(listToArray(reverseList(createList([])))); // Expected: []`,
//       python: `class ListNode:
//     def __init__(self, val=0, next=None):
//         self.val = val
//         self.next = next

// def reverseList(head):
//     # Write your solution here
//     pass

// # Helper functions
// def create_list(arr):
//     if not arr:
//         return None
//     head = ListNode(arr[0])
//     current = head
//     for val in arr[1:]:
//         current.next = ListNode(val)
//         current = current.next
//     return head

// def list_to_array(head):
//     arr = []
//     while head:
//         arr.append(head.val)
//         head = head.next
//     return arr

// # Test cases
// print(list_to_array(reverseList(create_list([1,2,3,4,5]))))  # Expected: [5,4,3,2,1]
// print(list_to_array(reverseList(create_list([1,2]))))  # Expected: [2,1]
// print(list_to_array(reverseList(create_list([]))))  # Expected: []`,
//       java: `class ListNode {
//     int val;
//     ListNode next;
//     ListNode(int val) { this.val = val; }
// }

// class Solution {
//     public static ListNode reverseList(ListNode head) {
//         // Write your solution here
        
//         return null;
//     }
    
//     // Helper functions
//     public static ListNode createList(int[] arr) {
//         if (arr.length == 0) return null;
//         ListNode head = new ListNode(arr[0]);
//         ListNode current = head;
//         for (int i = 1; i < arr.length; i++) {
//             current.next = new ListNode(arr[i]);
//             current = current.next;
//         }
//         return head;
//     }
    
//     public static String listToString(ListNode head) {
//         StringBuilder sb = new StringBuilder("[");
//         while (head != null) {
//             sb.append(head.val);
//             if (head.next != null) sb.append(",");
//             head = head.next;
//         }
//         sb.append("]");
//         return sb.toString();
//     }
    
//     public static void main(String[] args) {
//         System.out.println(listToString(reverseList(createList(new int[]{1,2,3,4,5})))); // Expected: [5,4,3,2,1]
//         System.out.println(listToString(reverseList(createList(new int[]{1,2})))); // Expected: [2,1]
//         System.out.println(listToString(reverseList(createList(new int[]{}))));  // Expected: []
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "[5,4,3,2,1]\n[2,1]\n[]",
//       python: "[5, 4, 3, 2, 1]\n[2, 1]\n[]",
//       java: "[5,4,3,2,1]\n[2,1]\n[]",
//     },
//   },

//   "merge-sorted-array": {
//     id: "merge-sorted-array",
//     title: "Merge Sorted Array",
//     difficulty: "Easy",
//     category: "Array • Two Pointers",
//     description: {
//       text: "You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, representing the number of elements in nums1 and nums2 respectively.",
//       notes: [
//         "Merge nums1 and nums2 into a single array sorted in non-decreasing order.",
//         "The final sorted array should not be returned by the function, but instead be stored inside the array nums1.",
//         "To accommodate this, nums1 has a length of m + n, where the first m elements denote the elements that should be merged, and the last n elements are set to 0 and should be ignored.",
//       ],
//     },
//     examples: [
//       {
//         input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3",
//         output: "[1,2,2,3,5,6]",
//         explanation: "The arrays we are merging are [1,2,3] and [2,5,6]. The result of the merge is [1,2,2,3,5,6].",
//       },
//       {
//         input: "nums1 = [1], m = 1, nums2 = [], n = 0",
//         output: "[1]",
//       },
//       {
//         input: "nums1 = [0], m = 0, nums2 = [1], n = 1",
//         output: "[1]",
//       },
//     ],
//     constraints: [
//       "nums1.length == m + n",
//       "nums2.length == n",
//       "0 ≤ m, n ≤ 200",
//       "1 ≤ m + n ≤ 200",
//       "-10⁹ ≤ nums1[i], nums2[j] ≤ 10⁹",
//     ],
//     starterCode: {
//       javascript: `function merge(nums1, m, nums2, n) {
//   // Write your solution here
  
// }
// // Test cases
// let test1 = [1,2,3,0,0,0];
// merge(test1, 3, [2,5,6], 3);
// console.log(test1); // Expected: [1,2,2,3,5,6]

// let test2 = [1];
// merge(test2, 1, [], 0);
// console.log(test2); // Expected: [1]

// let test3 = [0];
// merge(test3, 0, [1], 1);
// console.log(test3); // Expected: [1]`,
//       python: `def merge(nums1, m, nums2, n):
//     # Write your solution here
//     pass

// # Test cases
// test1 = [1,2,3,0,0,0]
// merge(test1, 3, [2,5,6], 3)
// print(test1)  # Expected: [1,2,2,3,5,6]

// test2 = [1]
// merge(test2, 1, [], 0)
// print(test2)  # Expected: [1]

// test3 = [0]
// merge(test3, 0, [1], 1)
// print(test3)  # Expected: [1]`,
//       java: `import java.util.*;
// class Solution {
//     public static void merge(int[] nums1, int m, int[] nums2, int n) {
//         // Write your solution here
        
//     }
    
//     public static void main(String[] args) {
//         int[] test1 = {1,2,3,0,0,0};
//         merge(test1, 3, new int[]{2,5,6}, 3);
//         System.out.println(Arrays.toString(test1)); // Expected: [1, 2, 2, 3, 5, 6]
        
//         int[] test2 = {1};
//         merge(test2, 1, new int[]{}, 0);
//         System.out.println(Arrays.toString(test2)); // Expected: [1]
        
//         int[] test3 = {0};
//         merge(test3, 0, new int[]{1}, 1);
//         System.out.println(Arrays.toString(test3)); // Expected: [1]
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "[1,2,2,3,5,6]\n[1]\n[1]",
//       python: "[1, 2, 2, 3, 5, 6]\n[1]\n[1]",
//       java: "[1, 2, 2, 3, 5, 6]\n[1]\n[1]",
//     },
//   },

//   "valid-parentheses": {
//     id: "valid-parentheses",
//     title: "Valid Parentheses",
//     difficulty: "Easy",
//     category: "String • Stack",
//     description: {
//       text: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
//       notes: [
//         "An input string is valid if:",
//         "1. Open brackets must be closed by the same type of brackets.",
//         "2. Open brackets must be closed in the correct order.",
//         "3. Every close bracket has a corresponding open bracket of the same type.",
//       ],
//     },
//     examples: [
//       {
//         input: 's = "()"',
//         output: "true",
//       },
//       {
//         input: 's = "()[]{}"',
//         output: "true",
//       },
//       {
//         input: 's = "(]"',
//         output: "false",
//       },
//     ],
//     constraints: [
//       "1 ≤ s.length ≤ 10⁴",
//       "s consists of parentheses only '()[]{}'",
//     ],
//     starterCode: {
//       javascript: `function isValid(s) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(isValid("()")); // Expected: true
// console.log(isValid("()[]{}")); // Expected: true
// console.log(isValid("(]")); // Expected: false`,
//       python: `def isValid(s):
//     # Write your solution here
//     pass
// # Test cases
// print(isValid("()"))  # Expected: True
// print(isValid("()[]{}"))  # Expected: True
// print(isValid("(]"))  # Expected: False`,
//       java: `import java.util.*;
// class Solution {
//     public static boolean isValid(String s) {
//         // Write your solution here
        
//         return false;
//     }
    
//     public static void main(String[] args) {
//         System.out.println(isValid("()")); // Expected: true
//         System.out.println(isValid("()[]{}")); // Expected: true
//         System.out.println(isValid("(]")); // Expected: false
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "true\ntrue\nfalse",
//       python: "True\nTrue\nFalse",
//       java: "true\ntrue\nfalse",
//     },
//   },

//   "best-time-to-buy-sell-stock": {
//     id: "best-time-to-buy-sell-stock",
//     title: "Best Time to Buy and Sell Stock",
//     difficulty: "Easy",
//     category: "Array • Dynamic Programming",
//     description: {
//       text: "You are given an array prices where prices[i] is the price of a given stock on the ith day.",
//       notes: [
//         "You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.",
//         "Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
//       ],
//     },
//     examples: [
//       {
//         input: "prices = [7,1,5,3,6,4]",
//         output: "5",
//         explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.",
//       },
//       {
//         input: "prices = [7,6,4,3,1]",
//         output: "0",
//         explanation: "In this case, no transactions are done and the max profit = 0.",
//       },
//     ],
//     constraints: [
//       "1 ≤ prices.length ≤ 10⁵",
//       "0 ≤ prices[i] ≤ 10⁴",
//     ],
//     starterCode: {
//       javascript: `function maxProfit(prices) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(maxProfit([7,1,5,3,6,4])); // Expected: 5
// console.log(maxProfit([7,6,4,3,1])); // Expected: 0`,
//       python: `def maxProfit(prices):
//     # Write your solution here
//     pass
// # Test cases
// print(maxProfit([7,1,5,3,6,4]))  # Expected: 5
// print(maxProfit([7,6,4,3,1]))  # Expected: 0`,
//       java: `class Solution {
//     public static int maxProfit(int[] prices) {
//         // Write your solution here
        
//         return 0;
//     }
    
//     public static void main(String[] args) {
//         System.out.println(maxProfit(new int[]{7,1,5,3,6,4})); // Expected: 5
//         System.out.println(maxProfit(new int[]{7,6,4,3,1})); // Expected: 0
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "5\n0",
//       python: "5\n0",
//       java: "5\n0",
//     },
//   },

//   // ===== MEDIUM PROBLEMS =====
//   "longest-substring-without-repeating": {
//     id: "longest-substring-without-repeating",
//     title: "Longest Substring Without Repeating Characters",
//     difficulty: "Medium",
//     category: "String • Sliding Window • Hash Table",
//     description: {
//       text: "Given a string s, find the length of the longest substring without repeating characters.",
//       notes: [],
//     },
//     examples: [
//       {
//         input: 's = "abcabcbb"',
//         output: "3",
//         explanation: 'The answer is "abc", with the length of 3.',
//       },
//       {
//         input: 's = "bbbbb"',
//         output: "1",
//         explanation: 'The answer is "b", with the length of 1.',
//       },
//       {
//         input: 's = "pwwkew"',
//         output: "3",
//         explanation: 'The answer is "wke", with the length of 3.',
//       },
//     ],
//     constraints: [
//       "0 ≤ s.length ≤ 5 * 10⁴",
//       "s consists of English letters, digits, symbols and spaces",
//     ],
//     starterCode: {
//       javascript: `function lengthOfLongestSubstring(s) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(lengthOfLongestSubstring("abcabcbb")); // Expected: 3
// console.log(lengthOfLongestSubstring("bbbbb")); // Expected: 1
// console.log(lengthOfLongestSubstring("pwwkew")); // Expected: 3`,
//       python: `def lengthOfLongestSubstring(s):
//     # Write your solution here
//     pass
// # Test cases
// print(lengthOfLongestSubstring("abcabcbb"))  # Expected: 3
// print(lengthOfLongestSubstring("bbbbb"))  # Expected: 1
// print(lengthOfLongestSubstring("pwwkew"))  # Expected: 3`,
//       java: `import java.util.*;
// class Solution {
//     public static int lengthOfLongestSubstring(String s) {
//         // Write your solution here
        
//         return 0;
//     }
    
//     public static void main(String[] args) {
//         System.out.println(lengthOfLongestSubstring("abcabcbb")); // Expected: 3
//         System.out.println(lengthOfLongestSubstring("bbbbb")); // Expected: 1
//         System.out.println(lengthOfLongestSubstring("pwwkew")); // Expected: 3
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "3\n1\n3",
//       python: "3\n1\n3",
//       java: "3\n1\n3",
//     },
//   },

//   "3sum": {
//     id: "3sum",
//     title: "3Sum",
//     difficulty: "Medium",
//     category: "Array • Two Pointers • Sorting",
//     description: {
//       text: "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.",
//       notes: [
//         "Notice that the solution set must not contain duplicate triplets.",
//       ],
//     },
//     examples: [
//       {
//         input: "nums = [-1,0,1,2,-1,-4]",
//         output: "[[-1,-1,2],[-1,0,1]]",
//         explanation: "The distinct triplets are [-1,0,1] and [-1,-1,2]. Notice that the order of the output and the order of the triplets does not matter.",
//       },
//       {
//         input: "nums = [0,1,1]",
//         output: "[]",
//         explanation: "The only possible triplet does not sum up to 0.",
//       },
//       {
//         input: "nums = [0,0,0]",
//         output: "[[0,0,0]]",
//       },
//     ],
//     constraints: [
//       "3 ≤ nums.length ≤ 3000",
//       "-10⁵ ≤ nums[i] ≤ 10⁵",
//     ],
//     starterCode: {
//       javascript: `function threeSum(nums) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(JSON.stringify(threeSum([-1,0,1,2,-1,-4]))); // Expected: [[-1,-1,2],[-1,0,1]]
// console.log(JSON.stringify(threeSum([0,1,1]))); // Expected: []
// console.log(JSON.stringify(threeSum([0,0,0]))); // Expected: [[0,0,0]]`,
//       python: `def threeSum(nums):
//     # Write your solution here
//     pass
// # Test cases
// print(threeSum([-1,0,1,2,-1,-4]))  # Expected: [[-1,-1,2],[-1,0,1]]
// print(threeSum([0,1,1]))  # Expected: []
// print(threeSum([0,0,0]))  # Expected: [[0,0,0]]`,
//       java: `import java.util.*;
// class Solution {
//     public static List<List<Integer>> threeSum(int[] nums) {
//         // Write your solution here
        
//         return new ArrayList<>();
//     }
    
//     public static void main(String[] args) {
//         System.out.println(threeSum(new int[]{-1,0,1,2,-1,-4})); // Expected: [[-1,-1,2],[-1,0,1]]
//         System.out.println(threeSum(new int[]{0,1,1})); // Expected: []
//         System.out.println(threeSum(new int[]{0,0,0})); // Expected: [[0,0,0]]
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: '[[-1,-1,2],[-1,0,1]]\n[]\n[[0,0,0]]',
//       python: "[[-1, -1, 2], [-1, 0, 1]]\n[]\n[[0, 0, 0]]",
//       java: "[[-1, -1, 2], [-1, 0, 1]]\n[]\n[[0, 0, 0]]",
//     },
//   },

//   "group-anagrams": {
//     id: "group-anagrams",
//     title: "Group Anagrams",
//     difficulty: "Medium",
//     category: "Array • Hash Table • String • Sorting",
//     description: {
//       text: "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
//       notes: [
//         "An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.",
//       ],
//     },
//     examples: [
//       {
//         input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
//         output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
//       },
//       {
//         input: 'strs = [""]',
//         output: '[[""]]',
//       },
//       {
//         input: 'strs = ["a"]',
//         output: '[["a"]]',
//       },
//     ],
//     constraints: [
//       "1 ≤ strs.length ≤ 10⁴",
//       "0 ≤ strs[i].length ≤ 100",
//       "strs[i] consists of lowercase English letters",
//     ],
//     starterCode: {
//       javascript: `function groupAnagrams(strs) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(JSON.stringify(groupAnagrams(["eat","tea","tan","ate","nat","bat"])));
// console.log(JSON.stringify(groupAnagrams([""])));
// console.log(JSON.stringify(groupAnagrams(["a"])));`,
//       python: `def groupAnagrams(strs):
//     # Write your solution here
//     pass
// # Test cases
// print(groupAnagrams(["eat","tea","tan","ate","nat","bat"]))
// print(groupAnagrams([""]))
// print(groupAnagrams(["a"]))`,
//       java: `import java.util.*;
// class Solution {
//     public static List<List<String>> groupAnagrams(String[] strs) {
//         // Write your solution here
        
//         return new ArrayList<>();
//     }
    
//     public static void main(String[] args) {
//         System.out.println(groupAnagrams(new String[]{"eat","tea","tan","ate","nat","bat"}));
//         System.out.println(groupAnagrams(new String[]{""}));
//         System.out.println(groupAnagrams(new String[]{"a"}));
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: '[["eat","tea","ate"],["tan","nat"],["bat"]]\n[[""]]\n[["a"]]',
//       python: "[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]\n[['']]\n[['a']]",
//       java: "[[eat, tea, ate], [tan, nat], [bat]]\n[[]]\n[[a]]",
//     },
//   },

//   "product-of-array-except-self": {
//     id: "product-of-array-except-self",
//     title: "Product of Array Except Self",
//     difficulty: "Medium",
//     category: "Array • Prefix Sum",
//     description: {
//       text: "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].",
//       notes: [
//         "The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.",
//         "You must write an algorithm that runs in O(n) time and without using the division operation.",
//       ],
//     },
//     examples: [
//       {
//         input: "nums = [1,2,3,4]",
//         output: "[24,12,8,6]",
//       },
//       {
//         input: "nums = [-1,1,0,-3,3]",
//         output: "[0,0,9,0,0]",
//       },
//     ],
//     constraints: [
//       "2 ≤ nums.length ≤ 10⁵",
//       "-30 ≤ nums[i] ≤ 30",
//       "The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer",
//     ],
//     starterCode: {
//       javascript: `function productExceptSelf(nums) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(productExceptSelf([1,2,3,4])); // Expected: [24,12,8,6]
// console.log(productExceptSelf([-1,1,0,-3,3])); // Expected: [0,0,9,0,0]`,
//       python: `def productExceptSelf(nums):
//     # Write your solution here
//     pass
// # Test cases
// print(productExceptSelf([1,2,3,4]))  # Expected: [24,12,8,6]
// print(productExceptSelf([-1,1,0,-3,3]))  # Expected: [0,0,9,0,0]`,
//       java: `import java.util.*;
// class Solution {
//     public static int[] productExceptSelf(int[] nums) {
//         // Write your solution here
        
//         return new int[0];
//     }
    
//     public static void main(String[] args) {
//         System.out.println(Arrays.toString(productExceptSelf(new int[]{1,2,3,4}))); // Expected: [24, 12, 8, 6]
//         System.out.println(Arrays.toString(productExceptSelf(new int[]{-1,1,0,-3,3}))); // Expected: [0, 0, 9, 0, 0]
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "[24,12,8,6]\n[0,0,9,0,0]",
//       python: "[24, 12, 8, 6]\n[0, 0, 9, 0, 0]",
//       java: "[24, 12, 8, 6]\n[0, 0, 9, 0, 0]",
//     },
//   },

//   "maximum-subarray": {
//     id: "maximum-subarray",
//     title: "Maximum Subarray",
//     difficulty: "Medium",
//     category: "Array • Dynamic Programming",
//     description: {
//       text: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
//       notes: [],
//     },
//     examples: [
//       {
//         input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
//         output: "6",
//         explanation: "The subarray [4,-1,2,1] has the largest sum 6.",
//       },
//       {
//         input: "nums = [1]",
//         output: "1",
//         explanation: "The subarray [1] has the largest sum 1.",
//       },
//       {
//         input: "nums = [5,4,-1,7,8]",
//         output: "23",
//         explanation: "The subarray [5,4,-1,7,8] has the largest sum 23.",
//       },
//     ],
//     constraints: ["1 ≤ nums.length ≤ 10⁵", "-10⁴ ≤ nums[i] ≤ 10⁴"],
//     starterCode: {
//       javascript: `function maxSubArray(nums) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4])); // Expected: 6
// console.log(maxSubArray([1])); // Expected: 1
// console.log(maxSubArray([5,4,-1,7,8])); // Expected: 23`,
//       python: `def maxSubArray(nums):
//     # Write your solution here
//     pass
// # Test cases
// print(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]))  # Expected: 6
// print(maxSubArray([1]))  # Expected: 1
// print(maxSubArray([5,4,-1,7,8]))  # Expected: 23`,
//       java: `class Solution {
//     public static int maxSubArray(int[] nums) {
//         // Write your solution here
        
//         return 0;
//     }
    
//     public static void main(String[] args) {
//         System.out.println(maxSubArray(new int[]{-2,1,-3,4,-1,2,1,-5,4})); // Expected: 6
//         System.out.println(maxSubArray(new int[]{1})); // Expected: 1
//         System.out.println(maxSubArray(new int[]{5,4,-1,7,8})); // Expected: 23
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "6\n1\n23",
//       python: "6\n1\n23",
//       java: "6\n1\n23",
//     },
//   },

//   // ===== HARD PROBLEMS =====
//   "trapping-rain-water": {
//     id: "trapping-rain-water",
//     title: "Trapping Rain Water",
//     difficulty: "Hard",
//     category: "Array • Two Pointers • Dynamic Programming • Stack",
//     description: {
//       text: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
//       notes: [],
//     },
//     examples: [
//       {
//         input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
//         output: "6",
//         explanation: "The elevation map is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water are being trapped.",
//       },
//       {
//         input: "height = [4,2,0,3,2,5]",
//         output: "9",
//       },
//     ],
//     constraints: [
//       "n == height.length",
//       "1 ≤ n ≤ 2 * 10⁴",
//       "0 ≤ height[i] ≤ 10⁵",
//     ],
//     starterCode: {
//       javascript: `function trap(height) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(trap([0,1,0,2,1,0,1,3,2,1,2,1])); // Expected: 6
// console.log(trap([4,2,0,3,2,5])); // Expected: 9`,
//       python: `def trap(height):
//     # Write your solution here
//     pass
// # Test cases
// print(trap([0,1,0,2,1,0,1,3,2,1,2,1]))  # Expected: 6
// print(trap([4,2,0,3,2,5]))  # Expected: 9`,
//       java: `class Solution {
//     public static int trap(int[] height) {
//         // Write your solution here
        
//         return 0;
//     }
    
//     public static void main(String[] args) {
//         System.out.println(trap(new int[]{0,1,0,2,1,0,1,3,2,1,2,1})); // Expected: 6
//         System.out.println(trap(new int[]{4,2,0,3,2,5})); // Expected: 9
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "6\n9",
//       python: "6\n9",
//       java: "6\n9",
//     },
//   },

//   "median-of-two-sorted-arrays": {
//     id: "median-of-two-sorted-arrays",
//     title: "Median of Two Sorted Arrays",
//     difficulty: "Hard",
//     category: "Array • Binary Search • Divide and Conquer",
//     description: {
//       text: "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.",
//       notes: [
//         "The overall run time complexity should be O(log (m+n)).",
//       ],
//     },
//     examples: [
//       {
//         input: "nums1 = [1,3], nums2 = [2]",
//         output: "2.00000",
//         explanation: "merged array = [1,2,3] and median is 2.",
//       },
//       {
//         input: "nums1 = [1,2], nums2 = [3,4]",
//         output: "2.30000",
//         explanation: "merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.",
//       },
//     ],
//     constraints: [
//       "nums1.length == m",
//       "nums2.length == n",
//       "0 ≤ m ≤ 1000",
//       "0 ≤ n ≤ 1000",
//       "1 ≤ m + n ≤ 2000",
//       "-10⁶ ≤ nums1[i], nums2[i] ≤ 10⁶",
//     ],
//     starterCode: {
//       javascript: `function findMedianSortedArrays(nums1, nums2) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(findMedianSortedArrays([1,3], [2])); // Expected: 2.0
// console.log(findMedianSortedArrays([1,2], [3,4])); // Expected: 2.5`,
//       python: `def findMedianSortedArrays(nums1, nums2):
//     # Write your solution here
//     pass
// # Test cases
// print(findMedianSortedArrays([1,3], [2]))  # Expected: 2.0
// print(findMedianSortedArrays([1,2], [3,4]))  # Expected: 2.5`,
//       java: `class Solution {
//     public static double findMedianSortedArrays(int[] nums1, int[] nums2) {
//         // Write your solution here
        
//         return 0.0;
//     }
    
//     public static void main(String[] args) {
//         System.out.println(findMedianSortedArrays(new int[]{1,3}, new int[]{2})); // Expected: 2.0
//         System.out.println(findMedianSortedArrays(new int[]{1,2}, new int[]{3,4})); // Expected: 2.5
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "2\n2.5",
//       python: "2.0\n2.5",
//       java: "2.0\n2.5",
//     },
//   },

//   "merge-k-sorted-lists": {
//     id: "merge-k-sorted-lists",
//     title: "Merge k Sorted Lists",
//     difficulty: "Hard",
//     category: "Linked List • Divide and Conquer • Heap • Merge Sort",
//     description: {
//       text: "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order.",
//       notes: [
//         "Merge all the linked-lists into one sorted linked-list and return it.",
//       ],
//     },
//     examples: [
//       {
//         input: "lists = [[1,4,5],[1,3,4],[2,6]]",
//         output: "[1,1,2,3,4,4,5,6]",
//         explanation: "The linked-lists are: [1->4->5, 1->3->4, 2->6]. Merging them into one sorted list: 1->1->2->3->4->4->5->6",
//       },
//       {
//         input: "lists = []",
//         output: "[]",
//       },
//       {
//         input: "lists = [[]]",
//         output: "[]",
//       },
//     ],
//     constraints: [
//       "k == lists.length",
//       "0 ≤ k ≤ 10⁴",
//       "0 ≤ lists[i].length ≤ 500",
//       "-10⁴ ≤ lists[i][j] ≤ 10⁴",
//       "lists[i] is sorted in ascending order",
//       "The sum of lists[i].length will not exceed 10⁴",
//     ],
//     starterCode: {
//       javascript: `class ListNode {
//   constructor(val, next = null) {
//     this.val = val;
//     this.next = next;
//   }
// }

// function mergeKLists(lists) {
//   // Write your solution here
  
// }

// // Helper functions
// function createList(arr) {
//   if (!arr.length) return null;
//   let head = new ListNode(arr[0]);
//   let current = head;
//   for (let i = 1; i < arr.length; i++) {
//     current.next = new ListNode(arr[i]);
//     current = current.next;
//   }
//   return head;
// }

// function listToArray(head) {
//   let arr = [];
//   while (head) {
//     arr.push(head.val);
//     head = head.next;
//   }
//   return arr;
// }

// // Test cases
// console.log(listToArray(mergeKLists([createList([1,4,5]), createList([1,3,4]), createList([2,6])]))); // Expected: [1,1,2,3,4,4,5,6]
// console.log(listToArray(mergeKLists([]))); // Expected: []
// console.log(listToArray(mergeKLists([createList([])]))); // Expected: []`,
//       python: `class ListNode:
//     def __init__(self, val=0, next=None):
//         self.val = val
//         self.next = next

// def mergeKLists(lists):
//     # Write your solution here
//     pass

// # Helper functions
// def create_list(arr):
//     if not arr:
//         return None
//     head = ListNode(arr[0])
//     current = head
//     for val in arr[1:]:
//         current.next = ListNode(val)
//         current = current.next
//     return head

// def list_to_array(head):
//     arr = []
//     while head:
//         arr.append(head.val)
//         head = head.next
//     return arr

// # Test cases
// print(list_to_array(mergeKLists([create_list([1,4,5]), create_list([1,3,4]), create_list([2,6])])))  # Expected: [1,1,2,3,4,4,5,6]
// print(list_to_array(mergeKLists([])))  # Expected: []
// print(list_to_array(mergeKLists([create_list([])])))  # Expected: []`,
//       java: `import java.util.*;

// class ListNode {
//     int val;
//     ListNode next;
//     ListNode(int val) { this.val = val; }
// }

// class Solution {
//     public static ListNode mergeKLists(ListNode[] lists) {
//         // Write your solution here
        
//         return null;
//     }
    
//     // Helper functions
//     public static ListNode createList(int[] arr) {
//         if (arr.length == 0) return null;
//         ListNode head = new ListNode(arr[0]);
//         ListNode current = head;
//         for (int i = 1; i < arr.length; i++) {
//             current.next = new ListNode(arr[i]);
//             current = current.next;
//         }
//         return head;
//     }
    
//     public static String listToString(ListNode head) {
//         StringBuilder sb = new StringBuilder("[");
//         while (head != null) {
//             sb.append(head.val);
//             if (head.next != null) sb.append(",");
//             head = head.next;
//         }
//         sb.append("]");
//         return sb.toString();
//     }
    
//     public static void main(String[] args) {
//         ListNode[] test1 = {createList(new int[]{1,4,5}), createList(new int[]{1,3,4}), createList(new int[]{2,6})};
//         System.out.println(listToString(mergeKLists(test1))); // Expected: [1,1,2,3,4,4,5,6]
        
//         System.out.println(listToString(mergeKLists(new ListNode[]{}))); // Expected: []
        
//         ListNode[] test3 = {createList(new int[]{})};
//         System.out.println(listToString(mergeKLists(test3))); // Expected: []
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "[1,1,2,3,4,4,5,6]\n[]\n[]",
//       python: "[1, 1, 2, 3, 4, 4, 5, 6]\n[]\n[]",
//       java: "[1,1,2,3,4,4,5,6]\n[]\n[]",
//     },
//   },

//   "word-ladder": {
//     id: "word-ladder",
//     title: "Word Ladder",
//     difficulty: "Hard",
//     category: "String • BFS • Hash Table",
//     description: {
//       text: "A transformation sequence from word beginWord to word endWord using a dictionary wordList is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that:",
//       notes: [
//         "Every adjacent pair of words differs by a single letter.",
//         "Every si for 1 <= i <= k is in wordList. Note that beginWord does not need to be in wordList.",
//         "sk == endWord",
//         "Given two words, beginWord and endWord, and a dictionary wordList, return the number of words in the shortest transformation sequence from beginWord to endWord, or 0 if no such sequence exists.",
//       ],
//     },
//     examples: [
//       {
//         input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
//         output: "5",
//         explanation: 'One shortest transformation sequence is "hit" -> "hot" -> "dot" -> "dog" -> "cog", which is 5 words long.',
//       },
//       {
//         input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]',
//         output: "0",
//         explanation: 'The endWord "cog" is not in wordList, therefore there is no valid transformation sequence.',
//       },
//     ],
//     constraints: [
//       "1 ≤ beginWord.length ≤ 10",
//       "endWord.length == beginWord.length",
//       "1 ≤ wordList.length ≤ 3000",
//       "wordList[i].length == beginWord.length",
//       "beginWord, endWord, and wordList[i] consist of lowercase English letters",
//       "beginWord != endWord",
//       "All the words in wordList are unique",
//     ],
//     starterCode: {
//       javascript: `function ladderLength(beginWord, endWord, wordList) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(ladderLength("hit", "cog", ["hot","dot","dog","lot","log","cog"])); // Expected: 5
// console.log(ladderLength("hit", "cog", ["hot","dot","dog","lot","log"])); // Expected: 0`,
//       python: `def ladderLength(beginWord, endWord, wordList):
//     # Write your solution here
//     pass
// # Test cases
// print(ladderLength("hit", "cog", ["hot","dot","dog","lot","log","cog"]))  # Expected: 5
// print(ladderLength("hit", "cog", ["hot","dot","dog","lot","log"]))  # Expected: 0`,
//       java: `import java.util.*;
// class Solution {
//     public static int ladderLength(String beginWord, String endWord, List<String> wordList) {
//         // Write your solution here
        
//         return 0;
//     }
    
//     public static void main(String[] args) {
//         System.out.println(ladderLength("hit", "cog", Arrays.asList("hot","dot","dog","lot","log","cog"))); // Expected: 5
//         System.out.println(ladderLength("hit", "cog", Arrays.asList("hot","dot","dog","lot","log"))); // Expected: 0
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "5\n0",
//       python: "5\n0",
//       java: "5\n0",
//     },
//   },

//   "longest-valid-parentheses": {
//     id: "longest-valid-parentheses",
//     title: "Longest Valid Parentheses",
//     difficulty: "Hard",
//     category: "String • Dynamic Programming • Stack",
//     description: {
//       text: "Given a string containing just the characters '(' and ')', return the length of the longest valid (well-formed) parentheses substring.",
//       notes: [],
//     },
//     examples: [
//       {
//         input: 's = "(()"',
//         output: "2",
//         explanation: 'The longest valid parentheses substring is "()".',
//       },
//       {
//         input: 's = ")()())"',
//         output: "4",
//         explanation: 'The longest valid parentheses substring is "()()".',
//       },
//       {
//         input: 's = ""',
//         output: "0",
//       },
//     ],
//     constraints: [
//       "0 ≤ s.length ≤ 3 * 10⁴",
//       "s[i] is '(', or ')'",
//     ],
//     starterCode: {
//       javascript: `function longestValidParentheses(s) {
//   // Write your solution here
  
// }
// // Test cases
// console.log(longestValidParentheses("(()")); // Expected: 2
// console.log(longestValidParentheses(")()())")); // Expected: 4
// console.log(longestValidParentheses("")); // Expected: 0`,
//       python: `def longestValidParentheses(s):
//     # Write your solution here
//     pass
// # Test cases
// print(longestValidParentheses("(()"))  # Expected: 2
// print(longestValidParentheses(")()())"))  # Expected: 4
// print(longestValidParentheses(""))  # Expected: 0`,
//       java: `class Solution {
//     public static int longestValidParentheses(String s) {
//         // Write your solution here
        
//         return 0;
//     }
    
//     public static void main(String[] args) {
//         System.out.println(longestValidParentheses("(()")); // Expected: 2
//         System.out.println(longestValidParentheses(")()())")); // Expected: 4
//         System.out.println(longestValidParentheses("")); // Expected: 0
//     }
// }`,
//     },
//     expectedOutput: {
//       javascript: "2\n4\n0",
//       python: "2\n4\n0",
//       java: "2\n4\n0",
//     },
//   },
// };

// export const LANGUAGE_CONFIG = {
//   javascript: {
//     name: "JavaScript",
//     icon: "/javascript.png",
//     monacoLang: "javascript",
//   },
//   python: {
//     name: "Python",
//     icon: "/python.png",
//     monacoLang: "python",
//   },
//   java: {
//     name: "Java",
//     icon: "/java.png",
//     monacoLang: "java",
//   },
//    // ✅ Add C++
//   cpp: {
//     name: "C++",
//     monacoLang: "cpp",
//     icon: "/cpp.png",
//   },
// };












 // !! this is another phase of the problem statement

// Example of how to add C++ to your problems
// I'll show you the pattern for a few problems - apply this to all 15

export const PROBLEMS = {
  "two-sum": {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    category: "Array • Hash Table",
    description: {
      text: "Given an array of integers nums and an integer target, return indices of the two numbers in the array such that they add up to target.",
      notes: [
        "You may assume that each input would have exactly one solution, and you may not use the same element twice.",
        "You can return the answer in any order.",
      ],
    },
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
      },
      {
        input: "nums = [3,3], target = 6",
        output: "[0,1]",
      },
    ],
    constraints: [
      "2 ≤ nums.length ≤ 10⁴",
      "-10⁹ ≤ nums[i] ≤ 10⁹",
      "-10⁹ ≤ target ≤ 10⁹",
      "Only one valid answer exists",
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {
  // Write your solution here
  
}
// Test cases
console.log(twoSum([2, 7, 11, 15], 9)); // Expected: [0, 1]
console.log(twoSum([3, 2, 4], 6)); // Expected: [1, 2]
console.log(twoSum([3, 3], 6)); // Expected: [0, 1]`,
      python: `def twoSum(nums, target):
    # Write your solution here
    pass
# Test cases
print(twoSum([2, 7, 11, 15], 9))  # Expected: [0, 1]
print(twoSum([3, 2, 4], 6))  # Expected: [1, 2]
print(twoSum([3, 3], 6))  # Expected: [0, 1]`,
      java: `import java.util.*;
class Solution {
    public static int[] twoSum(int[] nums, int target) {
        // Write your solution here
        
        return new int[0];
    }
    
    public static void main(String[] args) {
        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9))); // Expected: [0, 1]
        System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6))); // Expected: [1, 2]
        System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6))); // Expected: [0, 1]
    }
}`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your solution here
        
        return {};
    }
};

// Helper function to print vector
void printVector(const vector<int>& vec) {
    cout << "[";
    for (int i = 0; i < vec.size(); i++) {
        cout << vec[i];
        if (i < vec.size() - 1) cout << ", ";
    }
    cout << "]" << endl;
}

int main() {
    Solution sol;
    
    vector<int> test1 = {2, 7, 11, 15};
    printVector(sol.twoSum(test1, 9)); // Expected: [0, 1]
    
    vector<int> test2 = {3, 2, 4};
    printVector(sol.twoSum(test2, 6)); // Expected: [1, 2]
    
    vector<int> test3 = {3, 3};
    printVector(sol.twoSum(test3, 6)); // Expected: [0, 1]
    
    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[0,1]\n[1,2]\n[0,1]",
      python: "[0, 1]\n[1, 2]\n[0, 1]",
      java: "[0, 1]\n[1, 2]\n[0, 1]",
      cpp: "[0, 1]\n[1, 2]\n[0, 1]",
    },
  },

  "optimal-partition": {
  id: "optimal-partition",
  title: "Magician's Unique Tricks",
  difficulty: "Medium",
  category: "String • Greedy",

  description: {
    text: "Given a string s, partition it into one or more substrings such that every substring contains only unique characters (no character appears more than once within the same substring). Return the minimum number of substrings needed to form such a partition, where every character of s must belong to exactly one substring.",
    notes: [
      "Each substring must contain all distinct characters.",
      "You must partition the string in order without reordering characters.",
      "The goal is to minimize the total number of substrings."
    ]
  },

  examples: [
    {
      input: 's = "abacaba"',
      output: "4",
      explanation: 'One optimal partition is ("a","ba","cab","a"). The minimum number of substrings required is 4.'
    },
    {
      input: 's = "ssssss"',
      output: "6",
      explanation: 'Each substring can only contain one "s", so the partition must be ("s","s","s","s","s","s").'
    }
  ],

  constraints: [
    "1 <= s.length <= 10^5",
    "s consists only of lowercase English letters",
    "The solution should be efficient for large input sizes"
  ],

  starterCode: {
    javascript: `function minPartitions(s) {
  // Write your solution here
}

// Test cases
console.log(minPartitions("abacaba")); 
console.log(minPartitions("ssssss"));`,

    python: `def minPartitions(s):
    # Write your solution here
    pass

# Test cases
print(minPartitions("abacaba"))
print(minPartitions("ssssss"))`,

    java: `import java.util.*;

class Solution {
    public static int minPartitions(String s) {
        // Write your solution here
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(minPartitions("abacaba"));
        System.out.println(minPartitions("ssssss"));
    }
}`,

    cpp: `#include <iostream>
#include <string>
using namespace std;

class Solution {
public:
    int minPartitions(string s) {
        // Write your solution here
        return 0;
    }
};

int main() {
    Solution sol;
    cout << sol.minPartitions("abacaba") << endl;
    cout << sol.minPartitions("ssssss") << endl;
    return 0;
}`
  },

  expectedOutput: {
    javascript: "4\n6",
    python: "4\n6",
    java: "4\n6",
    cpp: "4\n6"
  }
}
  
,

  "reverse-linked-list": {
    id: "reverse-linked-list",
    title: "Reverse Linked List",
    difficulty: "Easy",
    category: "Linked List • Recursion",
    description: {
      text: "Given the head of a singly linked list, reverse the list, and return the reversed list.",
      notes: [],
    },
    examples: [
      {
        input: "head = [1,2,3,4,5]",
        output: "[5,4,3,2,1]",
      },
      {
        input: "head = [1,2]",
        output: "[2,1]",
      },
      {
        input: "head = []",
        output: "[]",
      },
    ],
    constraints: [
      "The number of nodes in the list is in the range [0, 3000]",
      "-3000 ≤ Node.val ≤ 3000",
    ],
    starterCode: {
      javascript: `class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function reverseList(head) {
  // Write your solution here
  
}

// Helper functions
function createList(arr) {
  if (!arr.length) return null;
  let head = new ListNode(arr[0]);
  let current = head;
  for (let i = 1; i < arr.length; i++) {
    current.next = new ListNode(arr[i]);
    current = current.next;
  }
  return head;
}

function listToArray(head) {
  let arr = [];
  while (head) {
    arr.push(head.val);
    head = head.next;
  }
  return arr;
}

// Test cases
console.log(listToArray(reverseList(createList([1,2,3,4,5])))); // Expected: [5,4,3,2,1]
console.log(listToArray(reverseList(createList([1,2])))); // Expected: [2,1]
console.log(listToArray(reverseList(createList([])))); // Expected: []`,
      python: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverseList(head):
    # Write your solution here
    pass

# Helper functions
def create_list(arr):
    if not arr:
        return None
    head = ListNode(arr[0])
    current = head
    for val in arr[1:]:
        current.next = ListNode(val)
        current = current.next
    return head

def list_to_array(head):
    arr = []
    while head:
        arr.append(head.val)
        head = head.next
    return arr

# Test cases
print(list_to_array(reverseList(create_list([1,2,3,4,5]))))  # Expected: [5,4,3,2,1]
print(list_to_array(reverseList(create_list([1,2]))))  # Expected: [2,1]
print(list_to_array(reverseList(create_list([]))))  # Expected: []`,
      java: `class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

class Solution {
    public static ListNode reverseList(ListNode head) {
        // Write your solution here
        
        return null;
    }
    
    // Helper functions
    public static ListNode createList(int[] arr) {
        if (arr.length == 0) return null;
        ListNode head = new ListNode(arr[0]);
        ListNode current = head;
        for (int i = 1; i < arr.length; i++) {
            current.next = new ListNode(arr[i]);
            current = current.next;
        }
        return head;
    }
    
    public static String listToString(ListNode head) {
        StringBuilder sb = new StringBuilder("[");
        while (head != null) {
            sb.append(head.val);
            if (head.next != null) sb.append(",");
            head = head.next;
        }
        sb.append("]");
        return sb.toString();
    }
    
    public static void main(String[] args) {
        System.out.println(listToString(reverseList(createList(new int[]{1,2,3,4,5})))); // Expected: [5,4,3,2,1]
        System.out.println(listToString(reverseList(createList(new int[]{1,2})))); // Expected: [2,1]
        System.out.println(listToString(reverseList(createList(new int[]{}))));  // Expected: []
    }
}`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

struct ListNode {
    int val;
    ListNode *next;
    ListNode(int x) : val(x), next(nullptr) {}
};

class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        // Write your solution here
        
        return nullptr;
    }
};

// Helper functions
ListNode* createList(const vector<int>& arr) {
    if (arr.empty()) return nullptr;
    ListNode* head = new ListNode(arr[0]);
    ListNode* current = head;
    for (int i = 1; i < arr.size(); i++) {
        current->next = new ListNode(arr[i]);
        current = current->next;
    }
    return head;
}

void printList(ListNode* head) {
    cout << "[";
    while (head) {
        cout << head->val;
        if (head->next) cout << ",";
        head = head->next;
    }
    cout << "]" << endl;
}

void deleteList(ListNode* head) {
    while (head) {
        ListNode* temp = head;
        head = head->next;
        delete temp;
    }
}

int main() {
    Solution sol;
    
    ListNode* test1 = createList({1,2,3,4,5});
    ListNode* result1 = sol.reverseList(test1);
    printList(result1); // Expected: [5,4,3,2,1]
    deleteList(result1);
    
    ListNode* test2 = createList({1,2});
    ListNode* result2 = sol.reverseList(test2);
    printList(result2); // Expected: [2,1]
    deleteList(result2);
    
    ListNode* test3 = createList({});
    ListNode* result3 = sol.reverseList(test3);
    printList(result3); // Expected: []
    
    return 0;
}`,
    },
    expectedOutput: {
      javascript: "[5,4,3,2,1]\n[2,1]\n[]",
      python: "[5, 4, 3, 2, 1]\n[2, 1]\n[]",
      java: "[5,4,3,2,1]\n[2,1]\n[]",
      cpp: "[5,4,3,2,1]\n[2,1]\n[]",
    },
  },

  "valid-parentheses": {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Easy",
    category: "String • Stack",
    description: {
      text: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
      notes: [
        "An input string is valid if:",
        "1. Open brackets must be closed by the same type of brackets.",
        "2. Open brackets must be closed in the correct order.",
        "3. Every close bracket has a corresponding open bracket of the same type.",
      ],
    },
    examples: [
      {
        input: 's = "()"',
        output: "true",
      },
      {
        input: 's = "()[]{}"',
        output: "true",
      },
      {
        input: 's = "(]"',
        output: "false",
      },
    ],
    constraints: [
      "1 ≤ s.length ≤ 10⁴",
      "s consists of parentheses only '()[]{}'",
    ],
    starterCode: {
      javascript: `function isValid(s) {
  // Write your solution here
  
}
// Test cases
console.log(isValid("()")); // Expected: true
console.log(isValid("()[]{}")); // Expected: true
console.log(isValid("(]")); // Expected: false`,
      python: `def isValid(s):
    # Write your solution here
    pass
# Test cases
print(isValid("()"))  # Expected: True
print(isValid("()[]{}"))  # Expected: True
print(isValid("(]"))  # Expected: False`,
      java: `import java.util.*;
class Solution {
    public static boolean isValid(String s) {
        // Write your solution here
        
        return false;
    }
    
    public static void main(String[] args) {
        System.out.println(isValid("()")); // Expected: true
        System.out.println(isValid("()[]{}")); // Expected: true
        System.out.println(isValid("(]")); // Expected: false
    }
}`,
      cpp: `#include <iostream>
#include <string>
#include <stack>
using namespace std;

class Solution {
public:
    bool isValid(string s) {
        // Write your solution here
        
        return false;
    }
};

int main() {
    Solution sol;
    
    cout << (sol.isValid("()") ? "true" : "false") << endl; // Expected: true
    cout << (sol.isValid("()[]{}") ? "true" : "false") << endl; // Expected: true
    cout << (sol.isValid("(]") ? "true" : "false") << endl; // Expected: false
    
    return 0;
}`,
    },
    expectedOutput: {
      javascript: "true\ntrue\nfalse",
      python: "True\nTrue\nFalse",
      java: "true\ntrue\nfalse",
      cpp: "true\ntrue\nfalse",
    },
  },

  "maximum-subarray": {
    id: "maximum-subarray",
    title: "Maximum Subarray",
    difficulty: "Medium",
    category: "Array • Dynamic Programming",
    description: {
      text: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
      notes: [],
    },
    examples: [
      {
        input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        output: "6",
        explanation: "The subarray [4,-1,2,1] has the largest sum 6.",
      },
      {
        input: "nums = [1]",
        output: "1",
        explanation: "The subarray [1] has the largest sum 1.",
      },
      {
        input: "nums = [5,4,-1,7,8]",
        output: "23",
        explanation: "The subarray [5,4,-1,7,8] has the largest sum 23.",
      },
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁵", "-10⁴ ≤ nums[i] ≤ 10⁴"],
    starterCode: {
      javascript: `function maxSubArray(nums) {
  // Write your solution here
  
}
// Test cases
console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4])); // Expected: 6
console.log(maxSubArray([1])); // Expected: 1
console.log(maxSubArray([5,4,-1,7,8])); // Expected: 23`,
      python: `def maxSubArray(nums):
    # Write your solution here
    pass
# Test cases
print(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]))  # Expected: 6
print(maxSubArray([1]))  # Expected: 1
print(maxSubArray([5,4,-1,7,8]))  # Expected: 23`,
      java: `class Solution {
    public static int maxSubArray(int[] nums) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(maxSubArray(new int[]{-2,1,-3,4,-1,2,1,-5,4})); // Expected: 6
        System.out.println(maxSubArray(new int[]{1})); // Expected: 1
        System.out.println(maxSubArray(new int[]{5,4,-1,7,8})); // Expected: 23
    }
}`,
      cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        // Write your solution here
        
        return 0;
    }
};

int main() {
    Solution sol;
    
    vector<int> test1 = {-2,1,-3,4,-1,2,1,-5,4};
    cout << sol.maxSubArray(test1) << endl; // Expected: 6
    
    vector<int> test2 = {1};
    cout << sol.maxSubArray(test2) << endl; // Expected: 1
    
    vector<int> test3 = {5,4,-1,7,8};
    cout << sol.maxSubArray(test3) << endl; // Expected: 23
    
    return 0;
}`,
    },
    expectedOutput: {
      javascript: "6\n1\n23",
      python: "6\n1\n23",
      java: "6\n1\n23",
      cpp: "6\n1\n23",
    },
  },

  "trapping-rain-water": {
    id: "trapping-rain-water",
    title: "Trapping Rain Water",
    difficulty: "Hard",
    category: "Array • Two Pointers • Dynamic Programming • Stack",
    description: {
      text: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
      notes: [],
    },
    examples: [
      {
        input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        output: "6",
        explanation: "The elevation map is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water are being trapped.",
      },
      {
        input: "height = [4,2,0,3,2,5]",
        output: "9",
      },
    ],
    constraints: [
      "n == height.length",
      "1 ≤ n ≤ 2 * 10⁴",
      "0 ≤ height[i] ≤ 10⁵",
    ],
    starterCode: {
      javascript: `function trap(height) {
  // Write your solution here
  
}
// Test cases
console.log(trap([0,1,0,2,1,0,1,3,2,1,2,1])); // Expected: 6
console.log(trap([4,2,0,3,2,5])); // Expected: 9`,
      python: `def trap(height):
    # Write your solution here
    pass
# Test cases
print(trap([0,1,0,2,1,0,1,3,2,1,2,1]))  # Expected: 6
print(trap([4,2,0,3,2,5]))  # Expected: 9`,
      java: `class Solution {
    public static int trap(int[] height) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(trap(new int[]{0,1,0,2,1,0,1,3,2,1,2,1})); // Expected: 6
        System.out.println(trap(new int[]{4,2,0,3,2,5})); // Expected: 9
    }
}`,
      cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int trap(vector<int>& height) {
        // Write your solution here
        
        return 0;
    }
};

int main() {
    Solution sol;
    
    vector<int> test1 = {0,1,0,2,1,0,1,3,2,1,2,1};
    cout << sol.trap(test1) << endl; // Expected: 6
    
    vector<int> test2 = {4,2,0,3,2,5};
    cout << sol.trap(test2) << endl; // Expected: 9
    
    return 0;
}`,
    },
    expectedOutput: {
      javascript: "6\n9",
      python: "6\n9",
      java: "6\n9",
      cpp: "6\n9",
    },
  },
};
export const LANGUAGE_CONFIG = {
  javascript: {
    name: "JavaScript",
    icon: "/javascript.png",
    monacoLang: "javascript",
  },
  python: {
    name: "Python",
    icon: "/python.png",
    monacoLang: "python",
  },
  java: {
    name: "Java",
    icon: "/java.png",
    monacoLang: "java",
  },
  cpp: {
    name: "C++",
    icon: "/cpp.png",
    monacoLang: "cpp",
  },
};

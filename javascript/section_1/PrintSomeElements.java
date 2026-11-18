public class PrintSomeElements {
    public static void printSomeElements(int[] arr,
					 Predicate shouldPrint) {
	for (int index = 0; index < arr.length; index++) {
	    int element = arr[index];
	    if (shouldPrint.isTrue(element)) {
		System.out.println(element);
	    }
	}
    }

    public static void printGreaterThan(int[] arr, int x) {
	printSomeElements(arr, new GreaterThan(x));
    }

    public static void main(String[] args) {
	printGreaterThan(new int[]{ 3, 2, 8, 4 }, 3);
    }
}

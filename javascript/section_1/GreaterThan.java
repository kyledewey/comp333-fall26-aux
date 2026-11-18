public class GreaterThan implements Predicate {
    private final int x;
    public GreaterThan(final int x) {
	this.x = x;
    }
    public boolean isTrue(int e) {
	return e > x;
    }
}

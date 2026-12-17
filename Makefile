.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1093 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1093 demo

grafico:
	./bin/ara1093 grafico > assets/grafico.svg

serve:
	./bin/ara1093 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1093 grafico > /tmp/ara1093-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1093-grafico-check.svg
	./bin/ara1093 demo > /dev/null
	./bin/ara1093 assess exemplo/areas.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
